import express from "express";
import dotenv from "dotenv";
import { db } from "./config/db.js";

dotenv.config();

const port = process.env.PORT || 5001;

const app = express()

app.use(express.json());

async function connectToDatabase() {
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
app.get("/", (req, res) => {
    res.send("Welcome to the Transactions API");
});

app.get("/api/transactions/:userId", async (req, res) => {
    try{
        const {userId} = req.params;
        console.log(userId)

    }catch(error){
        console.error("Error getting  transaction:", error);
        console.status(500).json({error: "Internal server error"});
    }

})

app.post('/api/transactions', async(req, res) => {
    try{
       const {user_id, title, amount, category} = req.body

       if (!user_id || !title || amount == undefined || !category){
        return res.status(400).json({error: "All fields are required"});
       }
       const transaction = await db` 
       INSERT INTO transactions (user_id, title, amount, category)
       VALUES (${user_id}, ${title}, ${amount}, ${category})
       RETURNING *;`

        res.status(201).json(transaction[0]);

    }catch(error){
        console.error("Error creating transaction:", error);
        console.status(500).json({error: "Internal server error"});
    }
}
)

connectToDatabase().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })
})