/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest.setup.js'],
  // tsconfig.json's @/assets/* alias; the preset maps only @/* (to src).
  moduleNameMapper: { '^@/assets/(.*)$': '<rootDir>/assets/$1' },
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/e2e/'],
};
