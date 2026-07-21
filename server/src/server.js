import "dotenv/config";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.listen(PORT, () => {
  try {
    console.log(`App listening on port ${PORT}`);
  } catch (error) {
    console.error(error);
  }
});
