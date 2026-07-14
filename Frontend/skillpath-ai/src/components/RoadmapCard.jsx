import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import {
  getRoadmapStorageKey,
  parseRoadmapTasks,
  loadCheckedState,
  saveCheckedState,
  computeProgress,
} from "../utils/roadmapProgress";
import ResourceRecommendations from "./ResourceRecommendations";
import "./RoadmapCard.css";

export default function RoadmapCard({ roadmap, goal = "", level = "", onProgressChange }) {
  const storageKey = useMemo(
    () => getRoadmapStorageKey(roadmap, goal, level),
    [roadmap, goal, level]
  );

  const tasks = useMemo(() => parseRoadmapTasks(roadmap), [roadmap]);

  const [checkedMap, setCheckedMap] = useState(() => {
    const saved = loadCheckedState(storageKey);
    if (Object.keys(saved).length) return saved;
    // Seed from any "- [x]" items the AI already marked done
    const seeded = {};
    tasks.forEach((t) => {
      if (t.defaultChecked) seeded[t.id] = true;
    });
    return seeded;
  });

  useEffect(() => {
    setCheckedMap(loadCheckedState(storageKey));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const progress = computeProgress(tasks, checkedMap);

  useEffect(() => {
    if (onProgressChange) onProgressChange(progress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  const toggleTask = (id) => {
    const next = { ...checkedMap, [id]: !checkedMap[id] };
    setCheckedMap(next);
    saveCheckedState(storageKey, next);
  };

  // Group tasks by section for display
  const sections = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      if (!map.has(t.section)) map.set(t.section, []);
      map.get(t.section).push(t);
    });
    return Array.from(map.entries());
  }, [tasks]);

  return (
    <div className="roadmap-card">
      <div className="roadmap-card-header">
        <h2>📚 Your Personalized Roadmap</h2>
        {tasks.length > 0 && (
          <div className="roadmap-progress-pill">
            <span className="roadmap-progress-bar">
              <span
                className="roadmap-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </span>
            <span className="roadmap-progress-label">{progress}% complete</span>
          </div>
        )}
      </div>

      {tasks.length === 0 ? (
        <p className="roadmap-empty-note">
          Couldn't detect checklist items in this roadmap — showing raw text
          below.
        </p>
      ) : (
        <div className="roadmap-checklist">
          {sections.map(([section, items]) => (
            <div className="roadmap-section" key={section}>
              <h4 className="roadmap-section-title">{section}</h4>
              <ul className="roadmap-task-list">
                {items.map((t) => (
                  <li
                    key={t.id}
                    className={`roadmap-task${checkedMap[t.id] ? " roadmap-task-done" : ""}`}
                    onClick={() => toggleTask(t.id)}
                  >
                    {checkedMap[t.id] ? (
                      <CheckCircle2 size={18} className="roadmap-task-icon roadmap-task-icon-done" />
                    ) : (
                      <Circle size={18} className="roadmap-task-icon" />
                    )}
                    <span>{t.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {goal && (
        <div className="roadmap-resources">
          <h4 className="roadmap-section-title">Recommended resources</h4>
          <ResourceRecommendations goal={goal} />
        </div>
      )}
    </div>
  );
}
