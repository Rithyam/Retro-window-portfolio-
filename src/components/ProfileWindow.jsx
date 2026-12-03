import React from "react";
import { CONTACT, PROFILE } from "../data/portfolioContext";

export function ProfileWindow({ onOpenWindow }) {
  return (
    <div className="xp-profile-body">
      {/* 220x220px Windows Picture and Fax Viewer style frame */}
      <figure className="xp-profile-frame" aria-label="Cartoon profile portrait of Rithyam Pathak">
        <img
          src="./avatar.png"
          alt="Cartoon portrait of Rithyam Pathak"
          width="220"
          height="220"
        />
      </figure>

      <div className="xp-profile-info">
        <h1 className="xp-profile-name">{PROFILE.name}</h1>
        <p className="xp-profile-role">{PROFILE.badge} &middot; {PROFILE.subtitle}</p>
        <p className="xp-profile-bio">{PROFILE.bio}</p>

        <div className="xp-profile-links">
          <a className="xp-btn" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="xp-btn" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <button type="button" className="xp-btn" onClick={() => onOpenWindow("win-projects")}>
            My Projects
          </button>
          <button type="button" className="xp-btn xp-btn-primary" onClick={() => onOpenWindow("win-contact")}>
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
}
