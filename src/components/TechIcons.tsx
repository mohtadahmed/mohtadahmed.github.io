/** Small, simplified tech marks used as floating bubbles in the hero. */
export const PythonMark = () => (
  <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden>
    <path d="M23.6 4c-9.4 0-8.8 4.1-8.8 4.1v4.2h9v1.3H11.2S5 12.9 5 22.4s5.4 9.1 5.4 9.1h3.2v-4.4s-.2-5.4 5.3-5.4h9.1s5.1.1 5.1-5V8.4S33.9 4 23.6 4Zm-5 2.9a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z" fill="#4b8bbe" />
    <path d="M24.4 44c9.4 0 8.8-4.1 8.8-4.1v-4.2h-9v-1.3h12.6s6.2.7 6.2-8.8-5.4-9.1-5.4-9.1h-3.2v4.4s.2 5.4-5.3 5.4h-9.1s-5.1-.1-5.1 5v8.3S14.1 44 24.4 44Zm5-2.9a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Z" fill="#ffd43b" />
  </svg>
);

export const ReactMark = () => (
  <svg viewBox="-12 -12 24 24" className="h-8 w-8" aria-hidden>
    <circle r="2" fill="#61dafb" />
    <g fill="none" stroke="#61dafb" strokeWidth="1">
      <ellipse rx="10" ry="4" />
      <ellipse rx="10" ry="4" transform="rotate(60)" />
      <ellipse rx="10" ry="4" transform="rotate(120)" />
    </g>
  </svg>
);

export const PiMark = () => (
  <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden>
    <path d="M17 9c3 0 6 2 7 5 1-3 4-5 7-5-1 4-4 6-7 6s-6-2-7-6Z" fill="#6cc04a" />
    {[
      [24, 21], [17, 25], [31, 25], [24, 29], [19, 33], [29, 33], [24, 38],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="4.6" fill="#c51a4a" />
    ))}
  </svg>
);

export const DjangoMark = () => <span className="font-mono text-lg font-bold text-[#44b78b]">dj</span>;

export const MqttMark = () => (
  <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="36" r="3" fill="#a78bfa" />
    <path d="M10 24a14 14 0 0 1 14 14" />
    <path d="M10 14a24 24 0 0 1 24 24" />
    <path d="M10 5a33 33 0 0 1 33 33" opacity=".5" />
  </svg>
);
