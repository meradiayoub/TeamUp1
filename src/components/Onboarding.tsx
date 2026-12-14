import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import type { Role, UserProfile } from "../types";

const roleOptions: { value: Role; title: string; description: string }[] = [
  { value: "Founder", title: "I have a project idea", description: "Find people to turn an idea into a real project." },
  { value: "Collaborator", title: "I want to join a team", description: "Contribute my skills to projects that matter." },
  { value: "Project Builder", title: "I want to do both", description: "Create projects and collaborate with others." },
  { value: "Mentor", title: "I want to mentor", description: "Share expertise and guide student teams." }
];
const fields = ["Artificial Intelligence", "Software Development", "Graphic Design", "Electronics & IoT", "Business & Marketing", "Data Science", "Engineering", "Education"];
const skillMap: Record<string, string[]> = {
  "Artificial Intelligence": ["Python", "Machine Learning", "Computer Vision", "Natural Language Processing", "Generative AI"],
  "Software Development": ["React", "JavaScript", "TypeScript", "Node.js", "PostgreSQL", "Mobile Development"],
  "Graphic Design": ["Figma", "UI/UX", "Adobe Illustrator", "Photoshop", "Branding"],
  "Electronics & IoT": ["Arduino", "Embedded Systems", "PCB Design", "IoT", "Electronics"],
  "Business & Marketing": ["Market Research", "Digital Marketing", "Business Strategy", "Financial Planning", "Entrepreneurship"],
  "Data Science": ["Python", "SQL", "Data Analysis", "Statistics", "Machine Learning"],
  "Engineering": ["CAD", "Prototyping", "Electronics", "Project Design", "Problem Solving"],
  "Education": ["Instructional Design", "Research", "Content Development", "EdTech", "Communication"]
};
const goals = ["Build real projects", "Find co-founders", "Grow my portfolio", "Learn from others", "Gain practical experience", "Share my expertise"];
type Props = { identity: { firstName: string; lastName: string; email: string }; onFinish: (profile: UserProfile) => void };

export default function Onboarding({ identity, onFinish }: Props) {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Role>("Project Builder");
  const [field, setField] = useState("Software Development");
  const [skills, setSkills] = useState<string[]>(["React"]);
  const [goalChoices, setGoalChoices] = useState<string[]>(["Build real projects"]);
  const [experience, setExperience] = useState("Beginner");
  const [availability, setAvailability] = useState("6–10 hours / week");
  const [wilaya, setWilaya] = useState("Algiers");
  const [workMode, setWorkMode] = useState("Hybrid");
  const [lookingFor, setLookingFor] = useState<string[]>(["UI/UX Designer", "Backend Developer"]);
  const steps = useMemo(() => ["Your purpose", role === "Mentor" ? "Your expertise" : "Your specialization", "Your skills", role === "Mentor" ? "Mentoring goals" : "Your goals", "How you collaborate", "Location"], [role]);
  const toggle = (value: string, list: string[], setter: (v: string[]) => void) => setter(list.includes(value) ? list.filter(x=>x!==value) : [...list,value]);
  const next = () => setStep(s=>Math.min(s+1,steps.length-1));
  const back = () => setStep(s=>Math.max(0,s-1));
  const finish = () => {
    const profile: UserProfile = {
      firstName: identity.firstName, lastName: identity.lastName, email: identity.email, role,
      headline: `${field} student | ${role}`, university: "Add your university", wilaya, city: wilaya,
      specialization: field, interests: [field], skills, experience, goals: goalChoices,
      availability, workMode, contribution: `I can contribute through ${skills.join(", ")}.`,
      lookingFor: role === "Founder" ? lookingFor : lookingFor, profileComplete: 72
    };
    onFinish(profile);
  };
  const choices = (items: string[], selected: string[], setter: (v: string[])=>void) => <div className="choice-grid">{items.map(item=><button type="button" key={item} className={`choice-card ${selected.includes(item)?"selected":""}`} onClick={()=>toggle(item,selected,setter)}><span>{item}</span>{selected.includes(item)&&<Check size={16}/>}</button>)}</div>;

  return <div className="onboarding-screen"><div className="onboarding-top"><div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><strong>TEAMUP<span> AI</span></strong><small>YOUR SMART PROFILE</small></div></div><span>STEP {step+1} OF {steps.length}</span></div><div className="onboarding-wrap"><div className="progress-track onboarding-progress"><span style={{width:`${((step+1)/steps.length)*100}%`}}/></div><div className="onboarding-intro"><div className="eyebrow">LET'S GET TO KNOW YOU</div><h1>Build a profile that<br/><span>works for your goals.</span></h1><p>We'll tailor your experience around what you want to do, what you can contribute, and the people you want to meet.</p></div><section className="onboarding-card"><div className="step-heading"><span className="step-count">0{step+1}</span><div><h2>{steps[step]}</h2><p>{step===0?"What brings you to TEAMUP AI?":step===1?"Choose the field that best represents your interests.":step===2?"Select the skills you can bring to a team.":step===3?"What would you like to achieve?":step===4?"Tell us how you prefer to collaborate.":"Where are you based?"}</p></div></div>
      {step===0&&<div className="role-grid">{roleOptions.map(r=><button type="button" key={r.value} className={`role-choice ${role===r.value?"selected":""}`} onClick={()=>setRole(r.value)}><b>{r.title}</b><small>{r.description}</small>{role===r.value&&<Check size={17}/>}</button>)}</div>}
      {step===1&&<div className="choice-grid">{fields.map(x=><button type="button" key={x} className={`choice-card ${field===x?"selected":""}`} onClick={()=>{setField(x);setSkills([]);}}><span>{x}</span>{field===x&&<Check size={16}/>}</button>)}</div>}
      {step===2&&choices(skillMap[field]||[],skills,setSkills)}
      {step===3&&choices(goals,goalChoices,setGoalChoices)}
      {step===4&&<div className="onboarding-fields"><label>Experience level<select value={experience} onChange={e=>setExperience(e.target.value)}>{["Beginner","Intermediate","Advanced","Expert"].map(x=><option key={x}>{x}</option>)}</select></label><label>Weekly availability<select value={availability} onChange={e=>setAvailability(e.target.value)}>{["1–2 hours / week","3–5 hours / week","6–10 hours / week","10+ hours / week"].map(x=><option key={x}>{x}</option>)}</select></label><label>Preferred work mode<select value={workMode} onChange={e=>setWorkMode(e.target.value)}>{["Remote","Hybrid","On-site","Flexible"].map(x=><option key={x}>{x}</option>)}</select></label><label>Who are you looking for?<div className="choice-grid compact">{choices(["Frontend Developer","Backend Developer","UI/UX Designer","AI Specialist","Business Partner","Electronics Engineer"],lookingFor,setLookingFor)}</div></label></div>}
      {step===5&&<div className="onboarding-fields"><label>Wilaya / Region<select value={wilaya} onChange={e=>setWilaya(e.target.value)}>{["Algiers","Batna","Constantine","Setif","Oran","Other"].map(x=><option key={x}>{x}</option>)}</select></label><p className="privacy-note">Your region helps us recommend nearby collaborators. Your precise address is never displayed.</p></div>}
      <div className="onboarding-actions"><button className="button button-secondary" onClick={back} disabled={step===0}><ArrowLeft size={15}/> Back</button>{step===steps.length-1?<button className="button button-primary" onClick={finish}>Create my profile <Check size={16}/></button>:<button className="button button-primary" onClick={next}>Continue <ArrowRight size={16}/></button>}</div></section><div className="onboarding-foot"><Sparkles size={14}/> Your answers shape a profile designed around your purpose.</div></div></div>;
}
