// Turns the AI-generated markdown roadmap into a real, checkable task list
// and persists completion state in localStorage so progress survives reloads.

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export function getRoadmapStorageKey(markdown, goal = "", level = "") {
  const base = `${goal}|${level}|${markdown || ""}`;
  return `skillpath_checklist_${hashString(base)}`;
}

// Parses "- item", "* item", "1. item" and "- [ ] item" style lines into
// checklist tasks, grouped under the nearest preceding heading.
export function parseRoadmapTasks(markdown) {
  if (!markdown) return [];

  const lines = markdown.split(/\r?\n/);
  const tasks = [];
  let currentSection = "Roadmap";
  let index = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const headingMatch = line.match(/^#{1,4}\s+(.*)/);
    if (headingMatch) {
      currentSection = headingMatch[1].replace(/[*_`]/g, "").trim();
      continue;
    }

    const bulletMatch = line.match(/^(?:[-*]|\d+[.)])\s+\[?( |x|X)?\]?\s*(.*)/);
    const plainBulletMatch = line.match(/^(?:[-*]|\d+[.)])\s+(.*)/);

    if (bulletMatch && /^(?:[-*]|\d+[.)])\s+\[( |x|X)\]/.test(line)) {
      // "- [ ] task" / "- [x] task" format
      const text = bulletMatch[2].replace(/[*_`]/g, "").trim();
      if (text) {
        tasks.push({
          id: `t-${index}`,
          section: currentSection,
          text,
          defaultChecked: /x/i.test(bulletMatch[1] || ""),
        });
        index += 1;
      }
    } else if (plainBulletMatch) {
      const text = plainBulletMatch[1].replace(/[*_`]/g, "").trim();
      if (text) {
        tasks.push({
          id: `t-${index}`,
          section: currentSection,
          text,
          defaultChecked: false,
        });
        index += 1;
      }
    }
  }

  return tasks;
}

export function loadCheckedState(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveCheckedState(storageKey, checkedMap) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(checkedMap));
  } catch {
    // storage full or unavailable — fail silently, UI still works this session
  }
}

export function computeProgress(tasks, checkedMap) {
  if (!tasks.length) return 0;
  const done = tasks.filter((t) => checkedMap[t.id]).length;
  return Math.round((done / tasks.length) * 100);
}
