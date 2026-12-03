import React from "react";
import { SKILLS } from "../data/portfolioContext";

export function SkillsWindow() {
  return (
    <div className="xp-dialog-inner">
      <div className="xp-tab-header">
        <span className="xp-tab-active">Technical Skills</span>
      </div>
      <div className="xp-tab-panel">
        <p className="xp-lead">
          Core languages, backend frameworks, data stores, and DevOps tooling used in production:
        </p>
        <dl className="xp-skills-list">
          {SKILLS.map((skill) => (
            <div className="xp-skill-group" key={skill.category}>
              <dt>{skill.category}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
