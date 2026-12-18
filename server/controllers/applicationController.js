import mongoose from "mongoose";
import Application from "../models/Application.js";
const statuses=["Applied","Interview","Assessment","Selected","Rejected"];
const validId=(id)=>mongoose.isValidObjectId(id);
export async function getApplications(req,res,next) {
 try {
  const filter={user:req.user._id};
  if(req.query.status && statuses.includes(req.query.status)) filter.status=req.query.status;
  if(req.query.search?.trim()) { const q=req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); filter.$or=[{company:{$regex:q,$options:"i"}},{role:{$regex:q,$options:"i"}},{location:{$regex:q,$options:"i"}}]; }
  const data=await Application.find(filter).sort({appliedDate:-1,createdAt:-1});
  res.json({success:true,count:data.length,data});
 } catch(e){next(e);}
}
export async function getApplication(req,res,next) {
 try { if(!validId(req.params.id)) return res.status(400).json({success:false,message:"Invalid application ID."});
 const data=await Application.findOne({_id:req.params.id,user:req.user._id});
 if(!data) return res.status(404).json({success:false,message:"Application not found."});
 res.json({success:true,data}); } catch(e){next(e);}
}
export async function createApplication(req,res,next) {
 try { const {company,role}=req.body;
 if(!company?.trim()||!role?.trim()) return res.status(400).json({success:false,message:"Company and role are required."});
 const {user:_,...payload}=req.body;
 const data=await Application.create({...payload,user:req.user._id});
 res.status(201).json({success:true,data}); } catch(e){next(e);}
}
export async function updateApplication(req,res,next) {
 try { if(!validId(req.params.id)) return res.status(400).json({success:false,message:"Invalid application ID."});
 const {user:_,...payload}=req.body;
 const data=await Application.findOneAndUpdate({_id:req.params.id,user:req.user._id},payload,{new:true,runValidators:true});
 if(!data) return res.status(404).json({success:false,message:"Application not found."});
 res.json({success:true,data}); } catch(e){next(e);}
}
export async function deleteApplication(req,res,next) {
 try { if(!validId(req.params.id)) return res.status(400).json({success:false,message:"Invalid application ID."});
 const data=await Application.findOneAndDelete({_id:req.params.id,user:req.user._id});
 if(!data) return res.status(404).json({success:false,message:"Application not found."});
 res.json({success:true,message:"Application deleted."}); } catch(e){next(e);}
}
