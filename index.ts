
import express from "express";
import dotenv from "dotenv"
dotenv.config();
const app = express();
const PORT = 5000

app.get("/health", (req, res) => {
  return res.status(200).json({ message: "all is good👍" })
})
app.get("/", (req, res) => {
  return res.status(200).json({ message: "hello vishal from EC2 3👍" })
})

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
}); 
