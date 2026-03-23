import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { userProfile } from '../data/mockData';

function ProfilePage() {
  return (
    <div className="space-y-4 pb-6">
      <h1 className="section-title">Profile</h1>

      <Card title="Digital Twin Profile" actions={<span className="text-[11px] text-muted">Synced</span>}>
        <h2 className="text-lg font-semibold">{userProfile.name}</h2>
        <p className="mt-1 text-sm text-muted">{userProfile.education}</p>
        <p className="text-sm text-muted">Target Role: {userProfile.targetRole}</p>
        <div className="mt-4">
          <p className="mb-2 text-sm text-muted">Profile Completion: {userProfile.completion}%</p>
          <ProgressBar value={userProfile.completion} />
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {userProfile.stats.map((item) => (
          <Card key={item.label} title={item.label}>
            <p className="text-sm text-muted">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-accent">{item.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default ProfilePage;
