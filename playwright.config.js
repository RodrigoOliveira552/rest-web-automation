import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv'; // Imports dotenv to load secret variables from a .env file
dotenv.config(); // Initializes the environment configuration

/*
 * Playwright Configuration - Global settings used by all tests.
 */
export default defineConfig({

  /**
   * Folder containing all test files.
   */
  testDir: './tests',

  /**
   * Prevent tests from running in parallel.
   * This makes the execution more stable.
   */
  fullyParallel: false,

  /**
   * Prevent committing test.only to CI.
   */
  forbidOnly: !!process.env.CI,

  /**
   * Retry failed tests only in CI.
   */
  retries: process.env.CI ? 2 : 0,

  /**
   * Number of parallel workers.
   */
  workers: process.env.CI ? 2 : 1,

  /**
   * Maximum execution time for each test.
   */
  timeout: 30000,

  /**
   * Default timeout for assertions.
   */
  expect: {
    timeout: 5000,
  },

  /**
   * Test reports.
   */
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  /**
   * Shared settings for all tests.
   */
  use: {

    /**
     * Base URL of the application.
     * Can be changed using a .env file.
     */
    baseURL: process.env.BASE_URL || 'https://front.serverest.dev',

    /**
     * Browser language.
     */
    locale: 'en-US',

    /**
     * Browser window size.
     */
    viewport: {
      width: 1920,
      height: 1080,
    },

    /**
     * Maximum time for actions like click() and fill().
     */
    actionTimeout: 10000,

    /**
     * Capture evidence only when a test fails.
     */
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',

  },

  /**
   * Browsers used during execution.
   */
  projects: [

    {

      /**
       * Execute tests only in Google Chrome.
       */
      name: 'Google Chrome',

      use: {

        ...devices['Desktop Chrome'],

        channel: 'chrome',

      },

    },

  ],

});