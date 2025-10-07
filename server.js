import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// import { adminRoutes } from "./src/routes/admin/AdminRoutes.js";
// import { dbConnect } from "./src/config/dbconnect.js";
// import { userRoutes } from "./src/routes/user/UserRoutes.js";

dotenv.config();

const app = express();
app.use('/images', express.static('./public'));
app.use(cors({ origin: '*' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// dbConnect();

// app.use("/api/admin", adminRoutes);
// app.use("/api/user", userRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
