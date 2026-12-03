import React from "react";

export function DesktopIcons({ onOpenWindow }) {
  return (
    <aside className="xp-desktop-icons" aria-label="Desktop icons">
      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-profile")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <rect x="7" y="6" width="34" height="36" rx="3" fill="#ffffff" stroke="#4f6d8f" strokeWidth="2" />
            <circle cx="24" cy="19" r="6" fill="#5b9bd5" />
            <path d="M13 36c2-6 6-9 11-9s9 3 11 9" fill="#5b9bd5" />
          </svg>
        </span>
        <span className="xp-icon-text">About Me</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-aitwin")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <circle cx="24" cy="18" r="8" fill="#52b54b" stroke="#1f5e1b" strokeWidth="2" />
            <path d="M10 41c2-9 7-13 14-13s12 4 14 13z" fill="#3168d5" stroke="#183b84" strokeWidth="2" />
            <circle cx="36" cy="36" r="6" fill="#7fba00" stroke="#ffffff" strokeWidth="2" />
          </svg>
        </span>
        <span className="xp-icon-text">AI Twin.exe</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-projects")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <path d="M4 12a3 3 0 0 1 3-3h12l4 4h18a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V12z" fill="#f7cf46" stroke="#b6820a" strokeWidth="2" />
            <path d="M4 18h40v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V18z" fill="#fde377" stroke="#b6820a" strokeWidth="2" />
          </svg>
        </span>
        <span className="xp-icon-text">My Projects</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-resume")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <path d="M10 5h19l9 9v29H10V5z" fill="#ffffff" stroke="#5b6b7c" strokeWidth="2" />
            <path d="M29 5v9h9" fill="#d9e4f1" stroke="#5b6b7c" strokeWidth="2" />
            <rect x="14" y="20" width="20" height="8" rx="1" fill="#d93025" />
            <text x="24" y="26.5" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="bold" fontFamily="Tahoma, sans-serif">
              PDF
            </text>
            <path d="M14 33h20M14 37h14" stroke="#7f8c9a" strokeWidth="2" />
          </svg>
        </span>
        <span className="xp-icon-text">Resume.pdf</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-skills")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <rect x="6" y="8" width="36" height="32" rx="3" fill="#e8eef7" stroke="#3168d5" strokeWidth="2" />
            <rect x="6" y="8" width="36" height="8" rx="2" fill="#245edb" />
            <circle cx="17" cy="27" r="6" fill="#52b54b" stroke="#266d22" strokeWidth="1.5" />
            <path d="M27 23h10M27 28h10M27 33h7" stroke="#3168d5" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </span>
        <span className="xp-icon-text">Skills</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-contact")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <rect x="5" y="11" width="38" height="26" rx="2" fill="#fff6d6" stroke="#c07c18" strokeWidth="2" />
            <path d="M6 12l18 14L42 12" fill="none" stroke="#c07c18" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="xp-icon-text">Contact Me</span>
      </button>

      <button type="button" className="xp-desktop-icon" onClick={() => onOpenWindow("win-recycle")}>
        <span className="xp-icon-img" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <path d="M12 15h24l-3 26H15l-3-26z" fill="#d9e8f7" stroke="#4f6d8f" strokeWidth="2" />
            <path d="M10 15h28l-2-4H12l-2 4z" fill="#a8c7e8" stroke="#4f6d8f" strokeWidth="2" />
            <path d="M19 21v14M24 21v14M29 21v14" stroke="#6f90b5" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="xp-icon-text">Recycle Bin</span>
      </button>
    </aside>
  );
}
