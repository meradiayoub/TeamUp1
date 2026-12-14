import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Sparkles, Users } from "lucide-react";

type AuthProps = { onComplete: (data: { firstName: string; lastName: string; email: string }) => void };

export default function Auth({ onComplete }: AuthProps) {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6 || (mode === "signup" && (!firstName.trim() || !lastName.trim()))) {
      setError("Enter a valid email and a password with at least 6 characters. Name fields are required for sign up.");
      return;
    }
    onComplete({ firstName: firstName.trim() || "Alex", lastName: lastName.trim() || "Morgan", email: email.trim() });
  }

  return <div className="auth-screen"><div className="auth-aside"><div className="brand auth-brand"><div className="brand-mark"><Sparkles size={19}/></div><div><strong>TEAMUP<span> AI</span></strong><small>BUILD BETTER TOGETHER</small></div></div><div className="auth-message"><span className="hero-kicker"><Users size={14}/> THE RIGHT PEOPLE CHANGE EVERYTHING</span><h1>Big ideas need<br/><span>the right team.</span></h1><p>Meet collaborators who complement your skills, share your ambition, and help turn your ideas into something real.</p><div className="auth-proof"><div className="proof-avatars"><i>SC</i><i>YB</i><i>MH</i><i>OK</i></div><span>Better teams start with better connections.</span></div></div><div className="auth-aside-foot">Find your people. Build your future.</div></div><div className="auth-main"><form className="auth-form" onSubmit={submit}><div className="eyebrow">WELCOME TO TEAMUP AI</div><h2>{mode === "signup" ? "Create your account" : "Welcome back"}</h2><p>{mode === "signup" ? "Start building a profile that reflects what you want to achieve." : "Sign in to continue your collaboration journey."}</p>{mode === "signup" && <div className="auth-name-row"><label>First name<input value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="Alex" required/></label><label>Last name<input value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Morgan" required/></label></div>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@university.edu" required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} required/></label>{error&&<div className="auth-error">{error}</div>}<button className="button button-primary button-full auth-submit" type="submit">{mode === "signup" ? "Create account" : "Sign in"} <ArrowRight size={16}/></button><div className="auth-switch">{mode === "signup" ? "Already have an account?" : "New to TEAMUP AI?"} <button type="button" onClick={()=>{setMode(mode==="signup"?"login":"signup");setError("");}}>{mode==="signup"?"Sign in":"Create account"}</button></div><div className="demo-note">Demo mode · Connect Supabase to enable secure, real authentication.</div></form></div></div>;
}
