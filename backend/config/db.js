import {neon} from '@neondatabase/serverless';

import "dotenv/config.js";

// Initialize and export the database connection
export const db = neon(process.env.DATABASE_URL);

export async function connectToDatabase() {
    try{
        await db`
        CREATE TABLE IF NOT EXISTS transactions(
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        created_at DATE DEFAULT CURRENT_DATE)`

        console.log("Connected to the database and ensured transactions table exists.");
    }catch(error){
        console.error("Error connecting to the database:", error);
        peocess.exit(1);

    }
}

