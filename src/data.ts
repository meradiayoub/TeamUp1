import type { Person, Project, UserProfile } from "./types";

export const defaultProfile: UserProfile = {
  firstName: "Alex", lastName: "Morgan", email: "alex.morgan@university.edu",
  role: "Project Builder", headline: "Computer Science student | AI enthusiast",
  university: "Northbridge University", wilaya: "Algiers", city: "Algiers",
  specialization: "Computer Science", interests: ["Artificial Intelligence", "Education", "Technology"],
  skills: ["Python", "React", "Machine Learning"], experience: "Intermediate",
  goals: ["Build real projects", "Meet collaborators", "Develop my portfolio"],
  availability: "6–10 hours / week", workMode: "Hybrid",
  contribution: "I can contribute to frontend development, Python prototyping and early product research.",
  lookingFor: ["UI/UX Designer", "Backend Developer"], profileComplete: 88
};

export const people: Person[] = [
  { id: 1, name: "Sarah Chen", initials: "SC", headline: "UI/UX Designer · Figma", role: "Collaborator", location: "Algiers", university: "USTHB", skills: ["Figma", "UI/UX", "Prototyping"], rating: 4.9, reviews: 12, match: 96, availability: "6–10 hours / week", bio: "Designing thoughtful digital experiences and turning complex ideas into simple interfaces." },
  { id: 2, name: "Yacine Benali", initials: "YB", headline: "Backend Developer · Node.js", role: "Collaborator", location: "Batna", university: "University of Batna 2", skills: ["Node.js", "PostgreSQL", "APIs"], rating: 4.8, reviews: 9, match: 92, availability: "10+ hours / week", bio: "Backend developer interested in scalable products and student-led innovation." },
  { id: 3, name: "Meriem Haddad", initials: "MH", headline: "Business & Marketing", role: "Project Builder", location: "Constantine", university: "University of Constantine 3", skills: ["Market Research", "Strategy", "Marketing"], rating: 4.7, reviews: 7, match: 89, availability: "6–10 hours / week", bio: "I help teams validate ideas, understand users and build practical go-to-market plans." },
  { id: 4, name: "Omar Khaldi", initials: "OK", headline: "Machine Learning Engineer", role: "Collaborator", location: "Algiers", university: "ESI", skills: ["Python", "Machine Learning", "OpenCV"], rating: 4.9, reviews: 16, match: 87, availability: "3–5 hours / week", bio: "Interested in applied AI, computer vision and building useful prototypes." },
  { id: 5, name: "Lina Boudiaf", initials: "LB", headline: "Electronics & IoT", role: "Collaborator", location: "Setif", university: "Ferhat Abbas University", skills: ["Arduino", "IoT", "Embedded Systems"], rating: 4.6, reviews: 5, match: 84, availability: "6–10 hours / week", bio: "Electronics student who enjoys building connected hardware prototypes." }
];

export const projects: Project[] = [
  { id: 101, title: "Smart Campus Navigator", category: "Artificial Intelligence", description: "A campus companion that helps students find rooms, services and accessible routes.", owner: "Meriem Haddad", location: "Algiers", mode: "Hybrid", stage: "Prototype", requiredSkills: ["React", "UI/UX", "Maps"], openRoles: ["Frontend Developer", "UI/UX Designer"], teamSize: 3, match: 94 },
  { id: 102, title: "Local Food Waste Exchange", category: "Social Impact", description: "Connect campus cafeterias and student communities to reduce avoidable food waste.", owner: "Adam Rahmani", location: "Batna", mode: "On-site", stage: "Idea", requiredSkills: ["Business", "Mobile Development", "Marketing"], openRoles: ["Mobile Developer", "Marketing Lead"], teamSize: 2, match: 89 },
  { id: 103, title: "AI Study Companion", category: "EdTech", description: "A study tool that turns course materials into structured revision plans and quizzes.", owner: "Nour Kaci", location: "Constantine", mode: "Remote", stage: "Development", requiredSkills: ["Python", "Machine Learning", "React"], openRoles: ["AI Developer", "Frontend Developer"], teamSize: 4, match: 86 },
  { id: 104, title: "Low-Cost Smart Irrigation", category: "IoT & Engineering", description: "An affordable sensor-based irrigation prototype for small farms and gardens.", owner: "Yanis Saadi", location: "Setif", mode: "Hybrid", stage: "Planning", requiredSkills: ["Arduino", "IoT", "Electronics"], openRoles: ["IoT Developer", "Electronics Student"], teamSize: 2, match: 82 }
];

export const regions = ["All regions", "Algiers", "Batna", "Constantine", "Setif", "Oran"];
export const skillOptions = ["All skills", "Python", "React", "UI/UX", "Figma", "Machine Learning", "Node.js", "Marketing", "Arduino", "IoT"];