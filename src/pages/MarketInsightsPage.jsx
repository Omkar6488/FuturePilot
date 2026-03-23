import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../components/Card';
import { trendingSkills, salaryDistribution } from '../data/mockData';

function MarketInsightsPage() {
  return (
    <div className="grid gap-4 pb-6 xl:grid-cols-2">
      <Card title="Trending Skills" actions={<span className="text-[11px] text-muted">Demand Index</span>}>
        <div className="mt-3 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trendingSkills}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A3B57" />
              <XAxis dataKey="name" stroke="#8B949E" tick={{ fontSize: 11 }} interval={0} angle={-16} height={50} textAnchor="end" />
              <YAxis stroke="#8B949E" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#111B2E', border: '1px solid #2A3B57' }} />
              <Bar dataKey="trend" fill="#38BDF8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Salary Distribution" actions={<span className="text-[11px] text-muted">Role Bands</span>}>
        <div className="mt-3 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={salaryDistribution} dataKey="value" nameKey="band" outerRadius={95} innerRadius={55}>
                {salaryDistribution.map((entry, idx) => (
                  <Cell key={entry.band} fill={idx % 2 === 0 ? '#38BDF8' : '#818CF8'} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#111B2E', border: '1px solid #2A3B57' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

export default MarketInsightsPage;
