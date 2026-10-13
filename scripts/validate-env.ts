import dotenv from 'dotenv';
import { getConfig, getRequiredEnvVars, resetConfigCache } from '../src/config/environment.js';
import { createLogger } from '../src/utils/logger.js';

dotenv.config();

const logger = createLogger({ prefix: 'validate-env' });

function main(): void {
  const missing = getRequiredEnvVars().filter((name) => {
    const value = process.env[name];
    return !value || value.trim() === '';
  });

  if (missing.length > 0) {
    logger.error(`Missing required environment variables: ${missing.join(', ')}`);
    logger.info('Copy .env.example to .env and provide the required values.');
    process.exit(1);
  }

  resetConfigCache();
  const config = getConfig();

  logger.info('Environment validation passed.');
  logger.info('Configuration summary:', {
    testEnv: config.testEnv,
    baseUrl: config.baseUrl,
    apiBaseUrl: config.apiBaseUrl,
    headless: config.headless,
    logLevel: config.logLevel,
  });
}

main();
