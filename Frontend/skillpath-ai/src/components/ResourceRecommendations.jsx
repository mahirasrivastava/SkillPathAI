import React from "react";
import { Youtube, BookOpen, GraduationCap, ExternalLink } from "lucide-react";
import { getResourcesForGoal } from "../data/resources";
import "./ResourceRecommendations.css";

const ICONS = {
  YouTube: Youtube,
  Docs: BookOpen,
  Course: GraduationCap,
};

export default function ResourceRecommendations({ goal }) {
  const topic = getResourcesForGoal(goal);

  return (
    <div className="resource-widget">
      <p className="resource-widget-topic">
        Curated for <span className="gradient-text">{topic.label}</span>
      </p>
      <ul className="resource-list">
        {topic.resources.map((r) => {
          const Icon = ICONS[r.type] || BookOpen;
          return (
            <li key={r.url} className="resource-item">
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                <span className={`resource-icon resource-icon-${r.type.toLowerCase()}`}>
                  <Icon size={15} />
                </span>
                <span className="resource-text">
                  <span className="resource-title">{r.title}</span>
                  <span className="resource-type">{r.type}</span>
                </span>
                <ExternalLink size={13} className="resource-external" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
