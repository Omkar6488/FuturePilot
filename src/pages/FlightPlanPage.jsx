import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { flightPlan } from '../data/mockData';

function FlightPlanPage() {
  return (
    <div className="space-y-4 pb-6">
      <h1 className="section-title">Flight Plan</h1>
      <div className="grid gap-4">
        {flightPlan.map((item) => (
          <Card key={item.title} title={item.title} actions={<p className="text-xs text-muted">{item.progress}%</p>}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Milestone</h3>
              <p className="text-xs text-muted">Active</p>
            </div>
            <p className="my-2 text-sm text-muted">{item.task}</p>
            <ProgressBar value={item.progress} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default FlightPlanPage;
