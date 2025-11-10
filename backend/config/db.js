import {neon} from '@neondatabase/serverless';

import "dotenv/config.js";

// Initialize and export the database connection
export const db = neon(process.env.DATABASE_URL);
