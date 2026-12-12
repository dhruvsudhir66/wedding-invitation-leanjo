
'use client';

import { useEffect, useState } from 'react';

type CountdownValues = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const initialValues: CountdownValues = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

export function Countdown({ date }: { date: string }) {
  const [left, setLeft] = useState<CountdownValues>(initialValues);

  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));

  useEffect(() => {
    const target = new Date(date).getTime();

    const updateCountdown = () => {
      const difference = Math.max(0, target - Date.now());

      setLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor(difference / 3600000) % 24,
        minutes: Math.floor(difference / 60000) % 60,
        seconds: Math.floor(difference / 1000) % 60,
      });
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, [date]);

  const units = [
    { label: 'Days', value: left.days },
    { label: 'Hours', value: left.hours },
    { label: 'Minutes', value: left.minutes },
    { label: 'Seconds', value: left.seconds },
  ];

  return (
    <section className="countdown-experience">
      <p className="countdown-date">{formattedDate}</p>

      <div className="countdown-content">
        <div className="countdown-heading">
          <span className="countdown-heading-line" />
          <p>Until we say I do</p>
          <span className="countdown-heading-line" />
        </div>

        <div className="countdown-timer">
          {units.map((unit) => (
            <div className="countdown-timer-unit" key={unit.label}>
              <strong>
                {String(unit.value).padStart(2, '0')}
              </strong>
              <span>{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="countdown-ornament">
          <span />
          <i>✳</i>
          <span />
        </div>
      </div>
    </section>
  );
}
