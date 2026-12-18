import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import {protect} from "./middleware/authMiddleware.js";
import {errorHandler,notFound} from "./middleware/errorMiddleware.js";
dotenv.config();
if(!process.env.JWT_SECRET) console.warn("JWT_SECRET is not set. Add a strong secret to server/.env.");
const app=express();
app.use(cors({origin:process.env.CLIENT_URL?.split(",") || "http://localhost:5173"}));
app.use(express.json({limit:"1mb"}));
app.get("/api/health",(req,res)=>res.json({success:true,message:"CareerTrack API is running."}));
app.use("/api/auth",authRoutes);
app.use("/api/applications",protect,applicationRoutes);
app.use(notFound);
app.use(errorHandler);
const PORT=process.env.PORT||5000;
try { await connectDB(); app.listen(PORT,()=>console.log(`CareerTrack API running at http://localhost:${PORT}`)); }
catch(error){console.error(`Server startup failed: ${error.message}`);process.exit(1);}
