import "dotenv/config";
import http from "http";
import { app } from "./app.js";

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

server.listen(PORT, () => {
  try {
    console.log(`App listening on port ${PORT}`);
  } catch (error) {
    console.error(error);
  }
});
