import express from "express";
import mongoose from "mongoose";
import User from "./models/User.js";
import cors from "cors";

// create express app
const app = express();
const PORT = 3000;
const MONGODB_URI = "";

// enable cors
const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET,POST,DELETE,PATCH",
};
app.use(cors(corsOptions));

// connect to mongodb
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

app.use(express.json());

// define routes

// home
app.get("/", (req, res) => {
  res.json({ message: "Hello World!", status: 200 });
});

// add user
app.post("/user-add", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const newUser = await User.create({ name, email, password });

  if (newUser) {
    return res.status(201).json({ message: "User created successfully." });
  } else {
    return res.status(400).json({ message: "Error creating user." });
  }
});

// get all users
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// listen for requests
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
