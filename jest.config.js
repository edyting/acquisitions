export default {
  moduleNameMapper: {
    '^#services/(cookies|format|jwt)\\.js$': '<rootDir>/src/utils/$1.js',
    '^#config/(.*)$': '<rootDir>/src/config/$1',
    '^#controllers/(.*)$': '<rootDir>/src/controllers/$1',
    '^#middleware/(.*)$': '<rootDir>/src/middleware/$1',
    '^#models/(.*)$': '<rootDir>/src/models/$1',
    '^#routes/(.*)$': '<rootDir>/src/routes/$1',
    '^#services/(.*)$': '<rootDir>/src/services/$1',
    '^#validations/(.*)$': '<rootDir>/src/validations/$1',
    '^#utils/(.*)$': '<rootDir>/src/utils/$1',
    '^#src/(.*)$': '<rootDir>/src/$1',
  },
  testEnvironment: 'node',
  collectCoverageFrom: ['src/**/*.js', '!src/index.js', '!src/server.js'],
  coverageDirectory: 'coverage',
  testMatch: ['<rootDir>/test/**/*.test.js', '<rootDir>/tests/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/test/setup.js'],
};
