import { Compass, FolderKanban, LayoutDashboard, MessageCircle, Trophy, Users, UserRound, Sparkles, X } from "lucide-react";
import type { Page } from "../types";

const nav: { label: Page; icon: typeof LayoutDashboard }[] = [
  { label: "Dashboard", icon: LayoutDashboard }, { label: "Discover", icon: Compass },
  { label: "Projects", icon: FolderKanban }, { label: "My Teams", icon: Users },
  { label: "Leaderboard", icon: Trophy }, { label: "Messages", icon: MessageCircle },
  { label: "My Profile", icon: UserRound }
];

export default function Sidebar({ page, setPage, open, close }: { page: Page; setPage: (p: Page) => void; open: boolean; close: () => void }) {
  return <>
    {open && <button className="mobile-scrim" onClick={close} aria-label="Close navigation" />}
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={19} /></div><div><strong>TEAMUP<span> AI</span></strong><small>BUILD BETTER TOGETHER</small></div><button className="icon-button mobile-close" onClick={close}><X size={18}/></button></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${page === label ? "active" : ""}`} onClick={() => { setPage(label); close(); }}><Icon size={18}/><span>{label}</span>{label === "Messages" && <i className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><strong>Build your next big idea</strong><p>Great teams start with the right people.</p><button onClick={() => { setPage("Discover"); close(); }}>Explore people <span>→</span></button></div><div className="sidebar-user"><div className="avatar avatar-small">AM</div><div><strong>Alex Morgan</strong><small>Project Builder</small></div><span className="online-dot"/></div></div>
    </aside>
  </>;
}