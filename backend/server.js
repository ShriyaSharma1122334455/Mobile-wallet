import express from "express";
import dotenv from "dotenv";
import { connectToDatabase } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();

const port = process.env.PORT || 5001;

const app = express()

//middleware
app.use(rateLimiter);
app.use(express.json());


app.get("/api/health", (req, res) => {
    res.send("API is running...");
});

app.use("/api/transactions", transactionsRoute);


connectToDatabase().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })
})