import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import { featureCards, howItWorks, testimonials } from '../data/mockData';

function LandingPage() {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <div className="relative overflow-hidden px-4 pb-12 pt-8 md:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-mesh" />

      <header className="glass mx-auto mb-12 flex w-full max-w-6xl items-center justify-between rounded-md px-4 py-3">
        <div>
          <h1 className="text-lg font-bold tracking-wide">FuturePilot</h1>
          <p className="text-xs text-muted">Career Simulation Workspace</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={goBack}>Back</Button>
          <Link to="/dashboard">
            <Button variant="ghost">Open Workspace</Button>
          </Link>
          <Link to="/onboarding">
            <Button>Start Simulation</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold leading-tight md:text-6xl"
        >
          Navigate Your Future with Precision
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-5 max-w-3xl text-base text-muted md:text-lg"
        >
          Professional career intelligence software for simulation-driven planning, skill diagnostics, and execution-ready growth roadmaps.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <Link to="/onboarding">
            <Button className="px-6 py-2.5">Start Simulation</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" className="px-6 py-2.5">
              Open Flight Deck
            </Button>
          </Link>
        </motion.div>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2 xl:grid-cols-4">
        {featureCards.map((feature, idx) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card title={feature.title}>
              <p className="mt-2 text-sm text-muted">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-6xl">
        <h2 className="section-title">How It Works</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {howItWorks.map((step) => (
            <Card key={step.step} title={`Step ${step.step}`}>
              <h3 className="font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl">
        <h2 className="section-title">Testimonials</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name}>
              <p className="text-sm leading-relaxed text-muted">"{item.quote}"</p>
              <p className="mt-4 font-semibold">{item.name}</p>
              <p className="text-xs text-muted">{item.role}</p>
            </Card>
          ))}
        </div>
      </section>

      <footer className="mx-auto mt-16 max-w-6xl rounded-md border border-[#2A3B57] bg-surface px-4 py-5 text-center text-sm text-muted">
        Built for ambitious learners. FuturePilot © 2026.
      </footer>
    </div>
  );
}

export default LandingPage;
