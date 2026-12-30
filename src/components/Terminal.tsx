import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Bratislava',
  weekday: 'short',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  year: 'numeric',
  timeZoneName: 'short',
  hour12: false,
});

const terminalChrome = (
  <>
    <div className="terminal-shadow horizontal" />
    <div className="terminal-shadow vertical" />
    <div className="terminal-frame horizontal" />
    <div className="terminal-frame vertical" />
    <div className="terminal-surface horizontal" />
    <div className="terminal-surface vertical" />
    <div className="terminal-controls" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
    <span className="terminal-title" aria-hidden="true">
      Terminal
    </span>
    <div className="terminal-grip" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  </>
);

function bratislavaDate() {
  const parts = dateFormatter.formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('weekday')} ${get('month')} ${get('day')} ${get('hour')}:${get('minute')}:${get('second')} ${get('timeZoneName')} ${get('year')}`;
}

export default function Terminal() {
  const [date, setDate] = useState(bratislavaDate);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setDate(bratislavaDate()), 6400);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div
      className="terminal"
      role="img"
      aria-label={`Terminal: whoami, Yurii Soma. Current time in Bratislava: ${date}`}
    >
      {terminalChrome}
      <div
        className={`terminal-screen${reducedMotion ? ' terminal-static' : ''}`}
        aria-hidden="true"
      >
        <p className="terminal-command command-whoami">
          <span className="prompt">$</span>
          <span className="typed-word">whoami</span>
        </p>
        <p className="terminal-result result-name">Yurii Soma</p>
        <p className="terminal-command command-date">
          <span className="prompt">$</span>
          <span className="typed-date">date</span>
        </p>
        <p className="terminal-result result-date">{date}</p>
        <p className="terminal-command command-last">
          <span className="prompt">$</span>
        </p>
        <span className="terminal-caret" />
      </div>
    </div>
  );
}
