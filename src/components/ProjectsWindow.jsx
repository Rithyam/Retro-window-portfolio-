import React from "react";
import { COMPETITIVE_PROGRAMMING, PROJECTS } from "../data/portfolioContext";

export function ProjectsWindow() {
  return (
    <div className="xp-explorer-body">
      <div className="xp-address-bar">
        <span className="xp-address-label">Address</span>
        <div className="xp-address-input">C:\Users\Rithyam\My Projects</div>
      </div>

      <div className="xp-explorer-content">
        {PROJECTS.map((project) => (
          <article className="xp-groupbox" key={project.title}>
            <div className="xp-card-top">
              <div>
                <h3>{project.title}</h3>
                <p className="xp-muted">{project.meta}</p>
              </div>
              <span className="xp-date">{project.date}</span>
            </div>
            <p className="xp-desc">{project.description}</p>
            <ul className="xp-tag-list" aria-label={`Technologies used in ${project.title}`}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}

        <article className="xp-groupbox">
          <div className="xp-card-top">
            <div>
              <h3>Competitive Programming</h3>
              <p className="xp-muted">1,200+ Algorithmic Problems Solved</p>
            </div>
            <span className="xp-date">Ratings</span>
          </div>
          <ul className="xp-bullets">
            {COMPETITIVE_PROGRAMMING.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
