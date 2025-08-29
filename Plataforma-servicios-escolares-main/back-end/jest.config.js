module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testRegex: '.*\\.spec\\.(t|j)s$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['tsconfig-paths/register'],
  // Ignorar archivos específicos en las pruebas
  testPathIgnorePatterns: [
    '/node_modules/',
    '\\.module\\.ts$',
    '\\.strategy\\.ts$',
    '\\index\\.ts$',
  ],
  // Excluir archivos específicos de la cobertura
  collectCoverageFrom: [
    'src/**/*.(t|j)s',
    '!src/**/*.spec.ts',
    '!src/**/*.spec.js',
    '!src/**/*.module.ts',
    '!src/**/*.strategy.ts',
    '!src/students/dto/index.ts',
    '!src/main.ts',
    '!src/utils/formatPeriod.ts',
    '!src/common/**',
  ],
  coverageDirectory: './coverage',
  testTimeout: 10000,
};
