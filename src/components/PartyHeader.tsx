import { useLayoutEffect, useState } from 'react';

const themeKey = 'nevermissbirthdays_theme';

export function PartyBrand() {
  const [dark, setDark] = useState(() => localStorage.getItem(themeKey) === 'dark');
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem(themeKey, dark ? 'dark' : 'light');
  }, [dark]);

  return (
      <div className="party-brand">
        <span className="badge">NeverMissBirthdays</span>
        <button type="button" className="ghost theme-toggle" aria-pressed={dark}
          aria-label="Dark mode" onClick={() => setDark(!dark)}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" /></>
              : <path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z" />}
          </svg>
          {dark ? 'Light' : 'Dark'}
        </button>
      </div>
  );
}

export function PartyHeader() {
  return (
    <>
      <PartyBrand />
      <svg className="party-art" aria-hidden="true" viewBox="0 0 320 166" fill="none">
        <defs>
          <linearGradient id="icing">
            <stop stopColor="#ffafba"/><stop offset="1" stopColor="#e65386"/>
          </linearGradient>
          <linearGradient id="balloon" x2="1" y2="1">
            <stop stopColor="#ffb391"/><stop offset="1" stopColor="#ff527f"/>
          </linearGradient>
        </defs>
        <g strokeWidth="5" strokeLinecap="round">
          <path stroke="#f79542" d="M24 97l8 5m171-75 6-11m82 106 8-3"/>
          <path stroke="#36b7af" d="M113 23l5 7m109 64 8-5M41 139l7-4"/>
          <path stroke="#c48cf3" d="M13 42q17-4 11 8t12 9m237 31q-11 6-2 11t-4 11"/>
          <path stroke="#ff7197" d="M87 95l-6-7m205-58 7-7"/>
        </g>
        <g className="party-balloons">
          <path d="M69 71q-18 23 4 40t-3 31m176-76q17 15 3 37t9 36" stroke="#cd89a6" strokeWidth="1.6"/>
          <path fill="url(#balloon)" d="M69 71C40 65 31 18 61 13c32-6 34 37 8 58l6 5-11 2Z"/>
          <path fill="#9a88ee" d="M246 66c-27-16-22-58 7-55 30 3 24 45-7 55l4 7-11-2Z"/>
          <path stroke="#fff" opacity=".7" strokeWidth="5" strokeLinecap="round" d="M54 36q0-8 7-12m178 9q2-9 10-11"/>
        </g>
        <ellipse cx="160" cy="148" rx="82" ry="10" fill="#ac608c" opacity=".18"/>
        <rect x="88" y="137" width="144" height="10" rx="5" fill="#5bbfbf"/>
        {[128,160,192].map((left,index) => (
          <g key={left} transform={'translate(' + left + ' ' + (index === 1 ? 6 : 20) + ')'}>
            <rect x="-5" y="21" width="10" height="52" rx="3" fill={['#9673dc','#f85b81','#44bdb7'][index]} />
            <path stroke="white" strokeWidth="3" d="M-5 37l10-6m-10 19 10-6"/>
            <path className="flame" fill="#ffa52c" d="M0 0Q-13 18 0 19Q13 18 0 0"/>
          </g>
        ))}
        <rect x="102" y="72" width="116" height="65" rx="9" fill="url(#icing)"/>
        <path stroke="#ffdbb2" strokeWidth="8" d="M102 114h116"/>
        <path fill="#fff6df" stroke="#ffcfaf" strokeWidth="1.5" d="M99 80q0-14 14-14h94q14 0 14 14v7q-8 17-19 3t-21 1-21-1-21 1-21-1-19-2Z"/>
        <path stroke="#fa6183" strokeWidth="4" strokeLinecap="round" d="M116 76l4 3m26-1 4-4m20 5 5 2m24-4 4-3"/>
      </svg>
    </>
  );
}
