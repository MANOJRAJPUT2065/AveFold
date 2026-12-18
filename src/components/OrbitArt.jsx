export function OrbitArt() {
  return (
    <svg className="orbit-art" viewBox="0 0 360 260" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="orb-fill" cx="30%" cy="24%" r="80%">
          <stop stopColor="var(--orb-light)"/><stop offset=".28" stopColor="var(--orb-mid-light)"/><stop offset=".64" stopColor="var(--orb-mid)"/><stop offset="1" stopColor="var(--orb-dark)"/>
        </radialGradient>
        <linearGradient id="orbit-line" x1="40" y1="30" x2="310" y2="230" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--orbit-light)"/><stop offset=".5" stopColor="var(--orbit-mid)"/><stop offset="1" stopColor="var(--orbit-dark)"/>
        </linearGradient>
        <clipPath id="sphere-clip"><circle cx="186" cy="130" r="82"/></clipPath>
      </defs>
      <g opacity=".23" stroke="var(--orbit-grid)" strokeWidth=".7">
        <path d="M20 44h320M20 86h320M20 128h320M20 170h320M20 212h320M62 20v220M108 20v220M154 20v220M200 20v220M246 20v220M292 20v220"/>
      </g>
      <ellipse cx="185" cy="132" rx="143" ry="47" transform="rotate(-24 185 132)" stroke="url(#orbit-line)" strokeWidth="1.4"/>
      <circle cx="186" cy="130" r="82" fill="url(#orb-fill)"/>
      <g clipPath="url(#sphere-clip)" stroke="var(--orbit-mesh)" strokeWidth=".8" opacity=".37" transform="rotate(-22 186 130)">
        {[18, 36, 55, 72].map((radius) => <ellipse key={radius} cx="186" cy="130" rx={radius} ry="82"/>)}
        {[-64, -44, -22, 0, 22, 44, 64].map((offset) => <ellipse key={offset} cx="186" cy={130 + offset} rx={Math.sqrt(82 ** 2 - offset ** 2)} ry={Math.max(3, 15 - Math.abs(offset) / 6)}/>)}
      </g>
      <path d="M53 180c14 20 86 10 165-25 78-35 132-79 123-98" stroke="url(#orbit-line)" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="70" cy="179" r="5" fill="var(--orbit-dot)"/><circle cx="299" cy="76" r="4" fill="var(--orbit-dot-alt)"/>
      <g stroke="var(--orbit-spark)" strokeLinecap="round"><path d="M45 65v12m-6-6h12M311 177v10m-5-5h10"/></g>
      <circle cx="100" cy="37" r="2" fill="var(--orbit-star)"/><circle cx="274" cy="219" r="2" fill="var(--orbit-star)"/>
    </svg>
  );
}
