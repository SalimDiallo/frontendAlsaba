module.exports = {
    preset: 'jest-expo',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    // Alias '@/...' (aussi géré par babel-plugin-module-resolver, mappé ici par sécurité)
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
    },
    // On conserve le transformIgnorePatterns du preset jest-expo (qui gère
    // expo-modules-core, react-native, etc.) ; inutile de le surcharger.
    testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}', '<rootDir>/__tests__/**/*.{ts,tsx}'],
};
