import { NavLink } from 'react-router-dom';
import { sidebarLinks } from '../data/mockData';

const iconMap = {
  'Flight Deck': '01',
  Trajectory: '02',
  Skills: '03',
  Roadmap: '04',
  Insights: '05',
  Mentor: '06',
  Resume: '07',
  Compare: '08',
  Profile: '09',
};

function Sidebar() {
  return (
    <aside className="glass fixed left-0 top-0 z-40 hidden h-screen w-60 rounded-none border-r border-[#2A3B57] p-4 lg:block">
      <div className="mb-6 border-b border-[#2A3B57] pb-3">
        <h1 className="text-base font-bold tracking-wide">FuturePilot</h1>
        <p className="text-[11px] uppercase tracking-[0.08em] text-muted">Workspace</p>
      </div>

      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Navigation</p>
      </div>

      <nav className="space-y-1">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `group relative flex items-center gap-2 rounded-md px-2.5 py-2 text-sm transition ${
                isActive ? 'bg-accent/15 text-text' : 'text-muted hover:bg-surface hover:text-text'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 bg-accent ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                <span className="inline-flex h-6 w-7 items-center justify-center rounded border border-[#2A3B57] bg-[#0B1220] text-[10px] font-bold text-muted">
              {iconMap[link.label] || 'FP'}
            </span>
                <span className="text-sm">{link.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
