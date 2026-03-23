import { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { resumeKeywords } from '../data/mockData';

function ResumeAnalyzerPage() {
  const [score] = useState(78);

  return (
    <div className="grid gap-4 pb-6 lg:grid-cols-12">
      <Card className="lg:col-span-8" title="Resume Analyzer" actions={<span className="text-[11px] text-muted">ATS-style Review</span>}>
        <label className="mt-2 block rounded-md border border-dashed border-[#2A3B57] bg-[#0B1220] p-8 text-center">
          <p className="text-muted">Upload resume (UI only)</p>
          <input type="file" className="mt-3" />
        </label>

        <div className="mt-6 rounded-md border border-[#2A3B57] bg-[#0B1220] p-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">Missing Keywords</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {resumeKeywords.map((keyword) => (
              <span key={keyword} className="rounded-md border border-violet/35 bg-violet/15 px-2 py-1 text-xs text-text">
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-md border border-[#2A3B57] bg-[#0B1220] p-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">Suggestions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Add measurable outcomes in project bullet points.</li>
            <li>Highlight ownership and collaboration impact.</li>
            <li>Improve keyword alignment for target role descriptions.</li>
          </ul>
          <div className="mt-5">
            <Button>Generate Improved Version</Button>
          </div>
        </div>
      </Card>

      <Card className="lg:col-span-4 flex flex-col items-center justify-center" title="ATS Score" actions={<span className="text-[11px] text-muted">Current</span>}>
        <div className="mt-2 flex h-40 w-40 items-center justify-center rounded-full border-[10px] border-accent/30 bg-[#0B1220]">
          <span className="text-3xl font-bold text-accent">{score}</span>
        </div>
        <p className="mt-3 text-sm text-muted">Strong profile with room for keyword optimization.</p>
      </Card>
    </div>
  );
}

export default ResumeAnalyzerPage;
