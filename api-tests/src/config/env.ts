import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file relative to the root of api-tests directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  baseUrl: process.env.BASE_URL || 'https://reqres.in/api',
  apiKey: process.env.REQRES_API_KEY || 'reqres-free-v1',
};
