import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: ['src/**/*.tsx', '!src/gql/**/*', 'src/**/*.ts'],
  generates: {
    'src/gql/zod.ts': {
      plugins: ['typescript-validation-schema'],
      documents: 'src/gql/**/*.gql',
      config: {
        scalars: {
          Decimal: 'string | number',
          JSON: 'any',
          Upload: 'any',
          ISO8601Date: 'string',
          ISO8601DateTime: 'string',
          Email: 'string',
          CompanyRegister: 'string',
          RegisterNumber: 'string',
          Phone: 'string',
          Locale: 'string',
        },
        scalarSchemas: {
          JSON: 'z.any()',
          Upload: 'z.any()',
          Locale: 'z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/)',
          ISO8601Date: 'z.string().date()',
          ISO8601DateTime: 'z.string().datetime()',
          Email: 'z.string().email()',
          Phone: 'z.string().regex(/^(\\+\\d{1,3}[- ]?)?\\d{8,12}$/)',
          Decimal: 'z.union([z.string(), z.number()])',
          CompanyRegister: 'z.string().regex(/^\\d{7}$/)',
          RegisterNumber: 'z.string().regex(/^[АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЬЭЮЯ]{2}\\d{8}$/)',
        },
        schema: 'zod',
        importFrom: '@/gql/graphql',
      },
    },
    'src/gql/': {
      preset: 'client',
      presetConfig: {
        fragmentMasking: false,
      },
      config: {
        scalars: {
          Decimal: 'string | number',
          JSON: 'any',
          Upload: 'any',
          ISO8601Date: 'string',
          ISO8601DateTime: 'string',
          Email: 'string',
          Phone: 'string',
          Locale: 'string',
        },
      },
    },
  },
  hooks: {
    afterAllFileWrite: ['prettier --write'],
  },
  overwrite: true,
  ignoreNoDocuments: true,
};

export default config;
