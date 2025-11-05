// // import dotenv from "dotenv";
// // import express, { Application, Request, Response } from "express";
// // import cors from "cors";
// // dotenv.config();
// // import bodyParser from "body-parser";

// // import { connectDB } from "./lib/db";
// // import authRoutes from "./routes/authRoutes";


// // const app: Application = express();
// // const port = process.env.PORT || 8000;

// // // Middlewares
// // app.use(cors());
// // app.use(express.json());
// // app.use(bodyParser.urlencoded({ extended: false }));

// // // Database connection
// // connectDB();

// // // Routes
// // app.get("/", (req: Request, res: Response) => {
// //   res.send("🚀 Hello TypeScript + Node.js + MongoDB!");
// // });

// // app.use("/auth", authRoutes);

// // // Start server
// // app.listen(port, () => {
// //   console.log(`✅ Server running on http://localhost:${port}`);
// // });
// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// // import morgan from "morgan";
// const morgan = require("morgan");
// import dotenv from "dotenv";
// dotenv.config();
// import { connectDB } from "./lib/db";
// import authRoutes from "./routes/authRoutes";

// const app = express();

// app.use(express.json());
// app.use(cors());
// app.use(helmet());
// app.use(morgan("dev"));

// app.use("/api/auth", authRoutes);

// const PORT = process.env.PORT || 8000;

// connectDB().then(() => {
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on http://localhost:${PORT}`);
//   });
// });

//api/index.ts
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { connectDB } from "./lib/db";
import authRoutes from "./routes/authRoutes";
// const authRoutes = require("./routes/authRoutes");


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("DB Connection Error:", err));
