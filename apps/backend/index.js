import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "./routes/index.js";
const app = express();

app.use(cors());

const port = process.env.PORT || 3000;
app.use(express.json());
app.use(router);

app.get("/api", (req, res) => {
  res.send("API API API");
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});