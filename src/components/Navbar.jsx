import { Link, NavLink, useNavigate } from 'react-router-dom';
import { sidebarLinks } from '../data/mockData';
import Button from './Button';

function Navbar() {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <header className="glass sticky top-0 z-30 mb-5 rounded-md px-4 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.1em] text-muted">Control Surface</p>
            <h2 className="text-sm font-semibold">Career Operations</h2>
          </div>
          <input
            placeholder="Search panels, roles, skills"
            className="hidden w-64 rounded-md border border-[#2A3B57] bg-[#0B1220] px-3 py-2 text-xs text-text outline-none transition focus:border-accent/70 lg:block"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={goBack}>
            Back
          </Button>
          <Link to="/onboarding">
            <Button variant="subtle">Onboard</Button>
          </Link>
          <Button variant="ghost">Sync</Button>
          <div className="rounded-md border border-[#2A3B57] bg-[#0B1220] px-2.5 py-1.5 text-xs font-semibold text-muted">RK</div>
        </div>
      </div>

      <div className="mt-2 flex gap-1 overflow-x-auto pb-1 lg:hidden">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-md border px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${
                isActive
                  ? 'border-accent/45 bg-accent/20 text-text'
                  : 'border-[#2A3B57] bg-[#0B1220] text-muted'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
