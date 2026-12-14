import type { Person, Project, UserProfile } from "../types";

const overlap = (a: string[], b: string[]) => {
  if (!a.length || !b.length) return 0;
  const aa = a.map(x => x.toLowerCase());
  return b.filter(x => aa.includes(x.toLowerCase())).length / Math.max(1, b.length);
};

export function personMatch(profile: UserProfile, person: Person): number {
  const skillComplement = overlap(profile.lookingFor, person.skills) * 0.35;
  const interest = overlap(profile.interests, person.skills) * 0.10;
  const location = profile.wilaya.toLowerCase() === person.location.toLowerCase() ? 0.15 : 0.05;
  const roleFit = person.role === "Collaborator" ? 0.15 : 0.08;
  const reputation = Math.min(person.rating / 5, 1) * 0.15;
  const availability = person.availability === profile.availability ? 0.10 : 0.05;
  return Math.round(Math.min(0.99, skillComplement + interest + location + roleFit + reputation + availability + 0.25) * 100);
}

export function projectMatch(profile: UserProfile, project: Project): number {
  const skill = overlap(profile.skills, project.requiredSkills) * 0.55;
  const interest = profile.interests.some(x => project.category.toLowerCase().includes(x.toLowerCase())) ? 0.15 : 0.05;
  const location = profile.wilaya.toLowerCase() === project.location.toLowerCase() ? 0.15 : 0.05;
  const availability = profile.workMode === project.mode ? 0.10 : 0.05;
  return Math.round(Math.min(0.99, skill + interest + location + availability + 0.20) * 100);
}