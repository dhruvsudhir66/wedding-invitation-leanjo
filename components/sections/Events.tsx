
import {
  MapPin,
  Clock,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import { Reveal } from "../ui/Reveal";

type EventItem = {
  time: string;
  title: string;
  detail: string;
  venue: string;
  mapUrl: string;
};

interface EventsProps {
  events: readonly EventItem[];
}

export function Events({ events }: EventsProps) {
  return (
    <section id="venue" className="wedding-events">

      <Reveal className="events-intro">
        <span className="events-eyebrow">
          JOIN US IN CELEBRATION
        </span>

        <h2>
          A day to <em>remember.</em>
        </h2>

        <p>
          A special day made even more beautiful with
          the people we love. We would be delighted
          to have you with us.
        </p>
      </Reveal>

      <div className="events-schedule">

        <div className="events-list">
          {events.map((event, index) => (
            <Reveal
              key={`${event.title}-${index}`}
              delay={index * 0.08}
              className="events-list-item"
            >
              <article className="event-row">

                <div className="event-index">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="event-information">

                  <div className="event-time">
                    <Clock size={13} strokeWidth={1.5} />
                    <span>{event.time}</span>
                  </div>

                  <h4>{event.title}</h4>

                  <p>{event.detail}</p>

                  <div className="event-location">
                    <MapPin size={13} strokeWidth={1.5} />
                    <span>{event.venue}</span>
                  </div>

                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="event-map-link"
                    aria-label={`View map for ${event.title} at ${event.venue}`}
                  >
                    <span>VIEW MAP & DIRECTIONS</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>

                </div>

                <div className="event-marker" aria-hidden="true">
                  <span />
                </div>

              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="events-closing">
        <CalendarDays size={17} strokeWidth={1.3} />
        <p>We can't wait to celebrate with you.</p>
      </Reveal>

    </section>
  );
}
