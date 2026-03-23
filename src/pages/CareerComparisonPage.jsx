import Card from '../components/Card';
import { careerComparison } from '../data/mockData';

function ComparisonColumn({ data }) {
  return (
    <Card title={data.title} actions={<span className="text-[11px] text-muted">Role Profile</span>}>
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between rounded-md border border-[#2A3B57] bg-[#0B1220] px-3 py-2">
          <span className="text-muted">Salary</span>
          <span className="font-semibold text-text">{data.salary}</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-[#2A3B57] bg-[#0B1220] px-3 py-2">
          <span className="text-muted">Growth</span>
          <span className="font-semibold text-text">{data.growth}</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.07em] text-muted">Core Skills</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {data.skills.map((skill) => (
            <span key={skill} className="rounded-md border border-accent/35 bg-accent/15 px-2 py-1 text-xs text-accent">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

function CareerComparisonPage() {
  return (
    <div className="space-y-4 pb-6">
      <h1 className="section-title">Career Comparison</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <ComparisonColumn data={careerComparison.left} />
        <ComparisonColumn data={careerComparison.right} />
      </div>
    </div>
  );
}

export default CareerComparisonPage;
