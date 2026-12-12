
"use client";

import { useEffect, useMemo, useState } from "react";
import { Reveal } from "../ui/Reveal";

interface CountdownSectionProps {
  date: string;
  image: string;
}

const IST_OFFSET = "+05:30";

function getTargetTimestamp(date: string): number {
  const value = date.trim();

  if (!value) return NaN;

  // Explicit timezone (Z or +05:30 / -04:00): respect it.
  const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value);

  // If no timezone is supplied, interpret the date as Indian Standard Time.
  const normalizedDate = hasTimezone
    ? value
    : `${value}${IST_OFFSET}`;

  return new Date(normalizedDate).getTime();
}

export function CountdownSection({
  date,
}: CountdownSectionProps) {
  const targetTimestamp = useMemo(
    () => getTargetTimestamp(date),
    [date]
  );

  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    if (!Number.isFinite(targetTimestamp)) {
      setRemainingMs(0);
      return;
    }

    const updateCountdown = () => {
      setRemainingMs(
        Math.max(0, targetTimestamp - Date.now())
      );
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  const validDate = Number.isFinite(targetTimestamp);

  const isComplete =
    validDate && remainingMs !== null && remainingMs <= 0;

  const totalSeconds =
    remainingMs !== null ? Math.floor(remainingMs / 1000) : null;

  const countdown = [
    {
      value:
        totalSeconds === null
          ? "--"
          : Math.floor(totalSeconds / 86400),
      label: "Days",
    },
    {
      value:
        totalSeconds === null
          ? "--"
          : Math.floor(totalSeconds / 3600) % 24,
      label: "Hours",
    },
    {
      value:
        totalSeconds === null
          ? "--"
          : Math.floor(totalSeconds / 60) % 60,
      label: "Minutes",
    },
    {
      value:
        totalSeconds === null
          ? "--"
          : totalSeconds % 60,
      label: "Seconds",
    },
  ];

  const targetDate = validDate
    ? new Date(targetTimestamp)
    : null;

  const weddingDate = targetDate
    ? targetDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "Date to be announced";

  const weekday = targetDate
    ? targetDate.toLocaleDateString("en-IN", {
        weekday: "long",
        timeZone: "Asia/Kolkata",
      })
    : "";

  return (
    <section id="countdown" className="wedding-countdown">
      <div className="countdown-editorial">

        <Reveal className="countdown-date-top">
          <span>{weekday}</span>
          {weekday && <i aria-hidden="true">·</i>}
          <span>{weddingDate}</span>
        </Reveal>

        <Reveal className="countdown-intro">
          <div className="countdown-eyebrow">
            <span aria-hidden="true" />
            SAVE THE DATE
            <span aria-hidden="true" />
          </div>

          <h2>
            The beginning of
            <br />
            <em>forever.</em>
          </h2>

          <p className="countdown-description">
            A beautiful day, a lifetime of memories.
            We cannot wait to celebrate with you.
          </p>
        </Reveal>

        <Reveal className="countdown-timer" delay={0.12}>
          <div className="countdown-timer-heading">
            <span className="countdown-timer-line" />

            <span>
              {!validDate
                ? "DATE TO BE ANNOUNCED"
                : isComplete
                  ? "THE DAY HAS ARRIVED"
                  : "UNTIL WE SAY I DO"}
            </span>

            <span className="countdown-timer-line" />
          </div>

          <div
            className="countdown-timer-grid"
            aria-label="Wedding countdown"
            aria-live="off"
          >
            {countdown.map((item) => (
              <div
                className="countdown-timer-cell"
                key={item.label}
              >
                <strong>
                  {typeof item.value === "number"
                    ? String(item.value).padStart(2, "0")
                    : item.value}
                </strong>

                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="countdown-closing" delay={0.2}>
          <div
            className="countdown-closing-ornament"
            aria-hidden="true"
          >
            <span />
            <i>✳</i>
            <span />
          </div>

          <p>
            A little more time,
            <br />
            until our forever begins.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
