import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Input from '../components/Input';
import TagInput from '../components/TagInput';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';

const interests = ['AI Products', 'Web Platforms', 'Fintech', 'Design Systems', 'Data Analytics'];

const initialState = {
  name: '',
  education: '',
  skills: ['React'],
  interests: [],
  experience: 1,
  resume: null,
};

function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialState);
  const totalSteps = 5;

  const title = useMemo(() => {
    const titles = [
      'Personal Snapshot',
      'Skill Inventory',
      'Interest Clusters',
      'Experience Level',
      'Resume Upload',
    ];
    return titles[step - 1];
  }, [step]);

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => Math.max(1, prev - 1));
      return;
    }

    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate('/');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <Card className="space-y-6" title="Onboarding Console" actions={<span className="text-[11px] text-muted">Step {step}/{totalSteps}</span>}>
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
          <div className="mt-3">
            <ProgressBar value={step} max={totalSteps} />
          </div>
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
          {step === 1 && (
            <div className="space-y-4">
              <Input
                label="Name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Enter your name"
              />
              <Input
                label="Education"
                value={form.education}
                onChange={(event) => setForm({ ...form, education: event.target.value })}
                placeholder="e.g. B.Tech CSE"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="mb-2 text-sm text-muted">Add your core skills</p>
              <TagInput value={form.skills} onChange={(skills) => setForm({ ...form, skills })} />
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="mb-3 text-sm text-muted">Select your interests</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {interests.map((item) => {
                  const active = form.interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          interests: active
                            ? form.interests.filter((interest) => interest !== item)
                            : [...form.interests, item],
                        })
                      }
                      className={`rounded-md border px-4 py-3 text-sm transition ${
                        active
                          ? 'border-accent/70 bg-accent/15 text-text'
                          : 'border-[#2A3B57] bg-[#0B1220] text-muted hover:text-text'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <p className="text-sm text-muted">Years of experience: {form.experience}</p>
              <input
                type="range"
                min="0"
                max="10"
                value={form.experience}
                onChange={(event) => setForm({ ...form, experience: Number(event.target.value) })}
                className="mt-5 w-full accent-accent"
              />
            </div>
          )}

          {step === 5 && (
            <label className="block cursor-pointer rounded-md border border-dashed border-[#2A3B57] bg-[#0B1220] p-8 text-center">
              <p className="text-sm text-muted">Upload your resume (UI only)</p>
              <input
                type="file"
                className="mt-4"
                onChange={(event) => setForm({ ...form, resume: event.target.files?.[0]?.name || null })}
              />
              {form.resume && <p className="mt-3 text-sm text-accent">Selected: {form.resume}</p>}
            </label>
          )}
        </motion.div>

        <div className="flex items-center justify-between border-t border-[#2A3B57] pt-3">
          <Button variant="ghost" onClick={handleBack}>
            Back
          </Button>
          {step < totalSteps ? (
            <Button onClick={() => setStep((prev) => Math.min(totalSteps, prev + 1))}>Next</Button>
          ) : (
            <Button onClick={() => navigate('/dashboard')}>Launch Flight Deck</Button>
          )}
        </div>
      </Card>
    </div>
  );
}

export default OnboardingPage;
