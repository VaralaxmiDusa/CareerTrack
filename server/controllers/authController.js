import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Application from "../models/Application.js";
const tokenFor = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn:"7d" });
const safeUser = (user) => ({ id:user._id, name:user.name, email:user.email });
export async function register(req,res,next) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({success:false,message:"Name, email and password are required."});
    if (password.length < 8) return res.status(400).json({success:false,message:"Password must contain at least 8 characters."});
    const exists = await User.findOne({email:email.toLowerCase().trim()});
    if (exists) return res.status(409).json({success:false,message:"An account with this email already exists."});
    const user = await User.create({name, email, password:await bcrypt.hash(password,12)});
    res.status(201).json({success:true,token:tokenFor(user._id),user:safeUser(user)});
  } catch(e) { next(e); }
}
export async function login(req,res,next) {
  try {
    const {email,password}=req.body;
    const user=await User.findOne({email:email?.toLowerCase().trim()}).select("+password");
    if (!user || !(await bcrypt.compare(password || "",user.password))) return res.status(401).json({success:false,message:"Invalid email or password."});
    res.json({success:true,token:tokenFor(user._id),user:safeUser(user)});
  } catch(e) { next(e); }
}
export async function me(req,res) { res.json({success:true,user:safeUser(req.user)}); }
