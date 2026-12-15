"use client";

import Link from "next/link";
function WakfuLogo() {
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#logo-clip)">
        <path d="M12.852 30.999c-1.838 1.164-9.56 4.943-11.418 1.742-2.065-3.554-1.66-4.264-.295-4.414 1.242-.136 7.347.968 10.431 1.054a3.8 3.8 0 0 0 1.282 1.617" fill="url(#logo-g1)" />
        <path d="M12.16 25.479a3.8 3.8 0 0 0-.83 1.816c-2.676-.126-8.236-.797-9.786-4.167-1.808-3.933-1.156-10.851.819-13.562a.974.974 0 0 1 1.596.03c3.036 4.484 2.62 10.42 8.2 15.883" fill="url(#logo-g2)" />
        <path d="M28.567 32.741c-1.86 3.2-9.58-.578-11.42-1.742a3.8 3.8 0 0 0 1.283-1.618c3.085-.085 9.19-1.19 10.432-1.054 1.364.15 1.77.86-.295 4.414" fill="url(#logo-g3)" />
        <path d="M28.456 23.128c-1.55 3.37-7.11 4.041-9.786 4.167a3.8 3.8 0 0 0-.83-1.816c5.582-5.464 5.165-11.4 8.201-15.883a.974.974 0 0 1 1.596-.03c1.975 2.71 2.628 9.63.82 13.562" fill="url(#logo-g4)" />
        <path d="M16.067 24.299a3.65 3.65 0 0 0-2.134 0c-1.906-6.44-5.286-20.184-.632-23.727a2.804 2.804 0 0 1 3.398 0c4.654 3.543 1.275 17.286-.632 23.727" fill="url(#logo-g5)" />
        <path d="M15 32.185c2.324 0 4.207-1.911 4.207-4.269S17.324 23.648 15 23.648s-4.207 1.91-4.207 4.268 1.884 4.27 4.207 4.27" fill="url(#logo-g6)" />
      </g>
      <defs>
        <linearGradient id="logo-g1" x1="6.426" y1="31.564" x2="6.426" y2="4.007" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71F2FF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <linearGradient id="logo-g2" x1="6.321" y1="31.564" x2="6.321" y2="4.008" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71F2FF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <linearGradient id="logo-g3" x1="23.574" y1="31.564" x2="23.574" y2="4.007" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71F2FF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <linearGradient id="logo-g4" x1="23.679" y1="31.564" x2="23.679" y2="4.008" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71F2FF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <linearGradient id="logo-g5" x1="15" y1="31.564" x2="15" y2="4.007" gradientUnits="userSpaceOnUse">
          <stop stopColor="#71F2FF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <linearGradient id="logo-g6" x1="15" y1="31.564" x2="15" y2="4.008" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E1FFFF" /><stop offset="1" stopColor="#29FFE5" />
        </linearGradient>
        <clipPath id="logo-clip"><path fill="#fff" d="M0 0h30v34H0z" /></clipPath>
      </defs>
    </svg>
  );
}

export function Navbar() {
  return <nav aria-label="Navigation principale" className="site-nav">
    <Link href="/" className="site-brand"><WakfuLogo /><span>WAKFU OPTIMIZER</span></Link>
    <a href="#catalogue" className="text-sm underline">Parcourir les objets</a>
    <a href="https://github.com/Duperopope/wakfu-optimizer" className="text-sm underline">Code source</a>
  </nav>;
}
