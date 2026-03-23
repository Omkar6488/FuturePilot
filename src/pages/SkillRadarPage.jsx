import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import Card from '../components/Card';
import { skillRadar } from '../data/mockData';

function SkillRadarPage() {
  const missing = skillRadar.filter((item) => item.required - item.current > 15);

  return (
    <div className="grid gap-4 pb-6 xl:grid-cols-3">
      <Card className="xl:col-span-2" title="Skill Radar" actions={<span className="text-[11px] text-muted">Current vs Required</span>}>
        <div className="mt-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillRadar}>
              <PolarGrid stroke="#2A3B57" />
              <PolarAngleAxis dataKey="skill" stroke="#8B949E" tick={{ fontSize: 11 }} />
              <Radar dataKey="required" stroke="#818CF8" fill="#818CF8" fillOpacity={0.14} />
              <Radar dataKey="current" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.28} />
              <Tooltip contentStyle={{ background: '#111B2E', border: '1px solid #2A3B57' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Missing Skills" actions={<span className="text-[11px] text-muted">Priority queue</span>}>
        <ul className="mt-4 space-y-3 text-sm text-muted">
          {missing.map((item) => (
            <li key={item.skill} className="rounded-md border border-[#2A3B57] bg-[#0B1220] p-3">
              <p className="font-medium text-text">{item.skill}</p>
              <p>Gap: {item.required - item.current} points</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default SkillRadarPage;
