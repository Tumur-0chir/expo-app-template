import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  // Add your modal/detail screens here
  // Example: ItemDetail: { id: string };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Add: undefined;
  Favorites: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
