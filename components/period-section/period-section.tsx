import { Cloudy, Moon, Sun } from 'lucide-react';

type PeriodType = 'morning' | 'afternoon' | 'evening';

type PeriodSectionProps = {
  period: {
    type: PeriodType;
    title: string;
  };
};

const periodIcons = {
  morning: <Sun className="text-accent-blue" />,
  afternoon: <Cloudy className="text-accent-orange" />,
  evening: <Moon className="text-accent-yellow" />,
} as const;

export const PeriodSection = ({ period }: PeriodSectionProps) => {
  const icon = periodIcons[period.type];

  return (
    <section className="mb-8 bg-background-tertiary rounded-xl">
      <div className="flex items-center px-5 py-3 justify-between border-b border-[#2E2C30]">
        <div>{icon}</div>
        <h2 className="text-label-large text-content-primary">
          {period.title}
        </h2>
      </div>
    </section>
  );
};
