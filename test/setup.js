import { jest } from '@jest/globals';

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test_db';
process.env.JWT_SECRET = 'test_jwt_secret_key';
process.env.LOG_LEVEL = 'error'; // Reduce log noise during tests

// Mock console methods to avoid noisy output during tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock database operations for unit tests (ESM-safe)
await jest.unstable_mockModule('#config/database.js', () => ({
  db: {
    select: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    $client: {
      query: jest.fn(),
    },
  },
  sql: jest.fn(),
}));

// Mock logger to prevent actual logging during tests (ESM-safe)
await jest.unstable_mockModule('#config/logger.js', () => ({
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
  },
}));
