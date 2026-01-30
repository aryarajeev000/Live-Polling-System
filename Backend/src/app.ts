import express from "express";
import cors from "cors";

import pollRoutes from "./routes/poll.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();


//middlewares
app.use(cors());
app.use(express.json());

//heath check route
app.get("/health", (req, res) => {
  res.status(200).send("API is healthy");
});

//routes
app.use("/api",pollRoutes);

//Global Error Handler
app.use(errorMiddleware)

export default app;
