import React from "react";
import { EDUCATION, EXPERIENCE, SKILLS } from "../data/portfolioContext";

export function ResumeWindow() {
  return (
    <div className="xp-resume-body">
      <div className="xp-toolbar-strip">
        <span className="xp-toolbar-title">Rithyam_Pathak_Resume.pdf</span>
        <a className="xp-btn xp-btn-primary" href="./assets/Rithyam_Pathak_Resume.pdf" download>
          Download PDF
        </a>
      </div>

      <div className="xp-document-page">
        <section className="xp-doc-section">
          <h3 className="xp-doc-heading">Experience</h3>
          {EXPERIENCE.map((job) => (
            <article className="xp-doc-block" key={job.role}>
              <div className="xp-card-top">
                <div>
                  <h4>{job.role}</h4>
                  <p className="xp-muted">{job.location}</p>
                </div>
                <span className="xp-date">{job.date}</span>
              </div>
              <ul className="xp-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="xp-doc-section">
          <h3 className="xp-doc-heading">Skills</h3>
          <dl className="xp-skills-list">
            {SKILLS.map((skill) => (
              <div className="xp-skill-group" key={skill.category}>
                <dt>{skill.category}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="xp-doc-section">
          <h3 className="xp-doc-heading">Education</h3>
          <article className="xp-doc-block">
            <div className="xp-card-top">
              <div>
                <h4>{EDUCATION.school}</h4>
                <p className="xp-muted">{EDUCATION.degree}</p>
              </div>
              <span className="xp-date">{EDUCATION.date}</span>
            </div>
            <p className="xp-muted">{EDUCATION.notes}</p>
          </article>
        </section>
      </div>
    </div>
  );
}
