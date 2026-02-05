import { ApolloClient, ApolloLink, InMemoryCache, Observable, ServerError } from '@apollo/client';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { getMainDefinition } from '@apollo/client/utilities';
// @ts-ignore
import UploadHttpLink from 'apollo-upload-client/UploadHttpLink.mjs';
import { createClient } from 'graphql-ws';
import { getApiUrl, getWsUrl } from '@/lib/constants';

// ReactNativeFile class for image uploads
export class ReactNativeFile {
  uri: string;
  name: string;
  type: string;

  constructor({ uri, name, type }: { uri: string; name: string; type: string }) {
    this.uri = uri;
    this.name = name;
    this.type = type;
  }
}

function customIsExtractableFile(value: unknown): value is ReactNativeFile {
  return value instanceof ReactNativeFile || (typeof value === 'object' && value !== null && 'uri' in value);
}

// Function to get access token - will be set by auth store
let getAccessTokenFn: (() => Promise<string | null>) | null = null;

export function setAuthTokenGetter(fn: () => Promise<string | null>) {
  getAccessTokenFn = fn;
}

// Function to handle logout - will be set by auth store
let logoutFn: (() => void) | null = null;

export function setLogoutFn(fn: () => void) {
  logoutFn = fn;
}

// Error handling link
const errorLink = new ApolloLink((operation, forward) => {
  if (!forward) return null as any;
  return new Observable((observer) => {
    const subscription = forward(operation).subscribe({
      next: (result) => observer.next(result),
      error: (networkError) => {
        if (networkError && (networkError as any).name === 'ServerError') {
          if ((networkError as ServerError).response?.status === 401) {
            logoutFn?.();
          }
        }
        observer.error(networkError);
      },
      complete: () => observer.complete(),
    });

    return () => {
      subscription.unsubscribe();
    };
  });
});

function createWsLink(): ApolloLink {
  return new GraphQLWsLink(
    createClient({
      lazy: true,
      retryAttempts: 3,
      url: `${getWsUrl()}/graphql`,
      connectionParams: async () => ({
        accessToken: getAccessTokenFn ? await getAccessTokenFn() : null,
      }),
    })
  );
}

function createAuthLink(): ApolloLink {
  return new ApolloLink(
    (operation, forward) =>
      new Observable((observer) => {
        (async () => {
          const { headers, noAuth } = operation.getContext();

          const accessToken = noAuth ? null : getAccessTokenFn ? await getAccessTokenFn() : null;

          const newHeaders = {
            ...headers,
            ...(accessToken && { authorization: `Bearer ${accessToken}` }),
          };

          operation.setContext({ headers: newHeaders });

          const subscription = forward!(operation).subscribe({
            next: (result) => observer.next(result),
            error: (err) => observer.error(err),
            complete: () => observer.complete(),
          });

          return () => subscription.unsubscribe();
        })().catch((err) => observer.error(err));
      })
  );
}

function createHttpLink(): ApolloLink {
  return new UploadHttpLink({
    uri: () => `${getApiUrl()}/graphql`,
    isExtractableFile: customIsExtractableFile,
  });
}

function generateLinks(): ApolloLink {
  const wsLink = createWsLink();
  const httpLink = createHttpLink();
  const auth = createAuthLink();

  const splitLink = ApolloLink.split(
    ({ query }) => {
      const def = getMainDefinition(query);
      return def.kind === 'OperationDefinition' && def.operation === 'subscription';
    },
    wsLink,
    auth.concat(httpLink)
  );

  return ApolloLink.from([errorLink, splitLink]);
}

export const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        // Add your custom field policies here
        // Example: properties: relayStylePagination(['filter', 'sort']),
      },
    },
  },
});

export const apolloClient = new ApolloClient({
  link: generateLinks(),
  cache,
});
