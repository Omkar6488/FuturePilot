import Card from '../components/Card';
import { careerPredictions } from '../data/mockData';

function TrajectoryPage() {
  return (
    <div className="space-y-4 pb-6">
      <h1 className="section-title">Trajectory Analysis</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {careerPredictions.map((item) => (
          <Card key={item.role} title="Role Projection" actions={<span className="text-[11px] text-muted">Confidence</span>}>
            <h3 className="font-semibold">{item.role}</h3>
            <p className="mt-2 text-2xl font-bold text-accent">{item.match}% match</p>
            <p className="text-sm text-muted">Estimated salary: {item.salary}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default TrajectoryPage;
