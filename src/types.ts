export type Role = "Founder" | "Collaborator" | "Project Builder" | "Mentor";
export type Page = "Dashboard" | "Discover" | "Projects" | "My Teams" | "Leaderboard" | "Messages" | "My Profile";
export type UserProfile = {
  firstName: string; lastName: string; email: string; role: Role; headline: string;
  university: string; wilaya: string; city: string; specialization: string;
  interests: string[]; skills: string[]; experience: string; goals: string[];
  availability: string; workMode: string; contribution: string; lookingFor: string[];
  profileComplete: number;
};
export type Person = {
  id: number; name: string; initials: string; headline: string; role: Role;
  location: string; university: string; skills: string[]; rating: number;
  reviews: number; match: number; availability: string; bio: string;
};
export type Project = {
  id: number; title: string; category: string; description: string; owner: string;
  location: string; mode: string; stage: string; requiredSkills: string[];
  openRoles: string[]; teamSize: number; match: number;
};