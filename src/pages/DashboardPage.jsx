import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
} from 'recharts';
import Card from '../components/Card';
import ChartWrapper from '../components/ChartWrapper';
import ProgressBar from '../components/ProgressBar';
import {
  careerPredictions,
  flightPlan,
  salaryDistribution,
  skillRadar,
  trendingSkills,
  yearlySimulation,
} from '../data/mockData';

const chartStyle = {
  axis: '#8B949E',
  accent: '#38BDF8',
  violet: '#818CF8',
  grid: '#2A3B57',
  tooltip: '#111B2E',
};

function DashboardPage() {
  const [year, setYear] = useState(2);

  const simulation = useMemo(() => yearlySimulation.find((item) => item.year === year), [year]);

  return (
    <div className="space-y-4 pb-6">
      <section className="grid gap-3 lg:grid-cols-3">
        {careerPredictions.map((prediction) => (
          <Card key={prediction.role} title="Trajectory Match" actions={<span className="text-[11px] text-muted">Updated now</span>}>
            <p className="text-sm font-semibold">{prediction.role}</p>
            <div className="mt-2 flex items-end justify-between">
              <p className="text-2xl font-bold text-accent">{prediction.match}%</p>
              <p className="text-xs text-muted">{prediction.salary}</p>
            </div>
            <div className="mt-3">
              <ProgressBar value={prediction.match} />
            </div>
          </Card>
        ))}
      </section>

      <section className="grid gap-3 xl:grid-cols-12">
        <ChartWrapper title="Skill Matrix" subtitle="Current vs target" className="xl:col-span-4">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillRadar}>
              <PolarGrid stroke={chartStyle.grid} />
              <PolarAngleAxis dataKey="skill" stroke={chartStyle.axis} tick={{ fontSize: 11 }} />
              <Radar dataKey="required" stroke={chartStyle.violet} fill={chartStyle.violet} fillOpacity={0.16} />
              <Radar dataKey="current" stroke={chartStyle.accent} fill={chartStyle.accent} fillOpacity={0.28} />
              <Tooltip contentStyle={{ background: chartStyle.tooltip, border: `1px solid ${chartStyle.grid}` }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Future Timeline Simulator" subtitle="Salary and role progression" className="xl:col-span-8">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.08em] text-muted">Year {year}</p>
            <p className="text-xs text-muted">{simulation?.impact}</p>
          </div>
          <div className="mb-3">
            <input
              type="range"
              min="0"
              max="5"
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
              className="w-full accent-accent"
            />
          </div>
          <ResponsiveContainer width="100%" height="82%">
            <LineChart data={yearlySimulation}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} />
              <XAxis dataKey="year" stroke={chartStyle.axis} tick={{ fontSize: 11 }} />
              <YAxis stroke={chartStyle.axis} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: chartStyle.tooltip, border: `1px solid ${chartStyle.grid}` }} />
              <Legend />
              <Line type="monotone" dataKey="salary" stroke={chartStyle.accent} strokeWidth={2} />
              <Line type="monotone" dataKey="roleLevel" stroke={chartStyle.violet} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </section>

      <section className="grid gap-3 xl:grid-cols-12">
        <Card className="xl:col-span-4" title="Flight Plan" actions={<span className="text-[11px] text-muted">4 Milestones</span>}>
          <div className="space-y-4">
            {flightPlan.map((item) => (
              <div key={item.title} className="rounded-md border border-[#2A3B57] bg-[#0B1220] p-3">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted">{item.progress}%</p>
                </div>
                <p className="mb-2 text-xs text-muted">{item.task}</p>
                <ProgressBar value={item.progress} />
              </div>
            ))}
          </div>
        </Card>

        <ChartWrapper title="Trending Skills" subtitle="Demand index" className="xl:col-span-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trendingSkills}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStyle.grid} />
              <XAxis dataKey="name" stroke={chartStyle.axis} tick={{ fontSize: 10 }} interval={0} angle={-20} height={58} textAnchor="end" />
              <YAxis stroke={chartStyle.axis} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: chartStyle.tooltip, border: `1px solid ${chartStyle.grid}` }} />
              <Bar dataKey="trend" fill={chartStyle.accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Salary Distribution" subtitle="Role bands" className="xl:col-span-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={salaryDistribution} dataKey="value" nameKey="band" outerRadius={82} innerRadius={48}>
                {salaryDistribution.map((item, index) => (
                  <Cell key={item.band} fill={index % 2 === 0 ? chartStyle.accent : chartStyle.violet} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: chartStyle.tooltip, border: `1px solid ${chartStyle.grid}` }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </section>
    </div>
  );
}

export default DashboardPage;
