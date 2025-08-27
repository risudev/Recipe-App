import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Database/dbConfig.js";
import recipeRoute from "./Routers/recipeRouter.js";

//dotenv configuration
dotenv.config();

//express initialization
const app = express();

//default middlewares
app.use(express.json());
app.use(cors());

//database
connectDB();

//port declaration
const port = process.env.PORT || 4000;

//default route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to Our Recipe App");
});

app.use("/api/recipes", recipeRoute);

//server starting
app.listen(port, () => {
    console.log(`Server Started and running on port ${port}`);
});
