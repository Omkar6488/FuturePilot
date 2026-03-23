import Card from './Card';

function ChartWrapper({ title, subtitle, children, className = '' }) {
  return (
    <Card title={title} actions={subtitle ? <p className="text-[11px] text-muted">{subtitle}</p> : null} className={`h-full ${className}`}>
      <div className="h-72 w-full">{children}</div>
    </Card>
  );
}

export default ChartWrapper;
