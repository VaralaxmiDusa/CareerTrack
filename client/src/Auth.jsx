import {useState} from "react";
import {BriefcaseBusiness,ArrowRight,LockKeyhole,Mail,UserRound} from "lucide-react";
import {loginUser,registerUser} from "./services/api";
export default function Auth({onAuthenticated}){
 const [mode,setMode]=useState("login"),[name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
 async function submit(e){e.preventDefault();setBusy(true);setError("");try{const result=mode==="login"?await loginUser({email,password}):await registerUser({name,email,password});localStorage.setItem("careertrack_token",result.token);onAuthenticated(result.user);}catch(err){setError(err.response?.data?.message||"Unable to connect. Check the API server.");}finally{setBusy(false);}}
 return <main className="auth-page"><section className="auth-card"><div className="auth-brand"><span className="brand-icon"><BriefcaseBusiness/></span><b>career<span>track</span></b></div><p className="eyebrow">YOUR CAREER, ORGANIZED</p><h1>{mode==="login"?"Welcome back":"Create your workspace"}</h1><p className="auth-subtitle">Keep every opportunity moving forward.</p>
 {error&&<div className="alert alert-error">{error}</div>}<form onSubmit={submit} className="auth-form">
 {mode==="register"&&<label><UserRound size={16}/><input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required maxLength={80}/></label>}
 <label><Mail size={16}/><input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
 <label><LockKeyhole size={16}/><input type="password" placeholder="Password (min. 8 characters)" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/></label>
 <button className="button button-primary auth-submit" disabled={busy}>{busy?"Please wait":mode==="login"?"Sign in":"Create account"}<ArrowRight size={17}/></button></form>
 <p className="auth-switch">{mode==="login"?"New to CareerTrack?":"Already have an account?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}>{mode==="login"?"Create account":"Sign in"}</button></p>
 <small className="auth-security">Your applications are private to your account.</small></section></main>;
}
