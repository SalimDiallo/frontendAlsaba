// Mock d'AsyncStorage (fourni par le paquet) pour les tests.
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
