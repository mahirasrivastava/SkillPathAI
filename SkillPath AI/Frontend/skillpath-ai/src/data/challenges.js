export const CHALLENGE_BANK = [
  { title: "FizzBuzz, your way", difficulty: "Easy", category: "Logic", text: "Print numbers 1–100. Multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', both print 'FizzBuzz'." },
  { title: "Reverse a string", difficulty: "Easy", category: "Strings", text: "Write a function that reverses a string without using a built-in reverse method." },
  { title: "Find the duplicate", difficulty: "Easy", category: "Arrays", text: "Given an array of numbers, return the first value that appears more than once." },
  { title: "Palindrome checker", difficulty: "Easy", category: "Strings", text: "Write a function that checks whether a given string reads the same forwards and backwards." },
  { title: "Two sum", difficulty: "Easy", category: "Arrays", text: "Given an array and a target, return the indices of two numbers that add up to the target." },
  { title: "Flatten nested arrays", difficulty: "Medium", category: "Arrays", text: "Write a function that flattens an arbitrarily nested array into a single flat array." },
  { title: "Debounce a function", difficulty: "Medium", category: "JavaScript", text: "Implement a debounce(fn, delay) utility from scratch, no libraries." },
  { title: "Build a stopwatch", difficulty: "Medium", category: "UI", text: "Build a start/stop/reset stopwatch component with a live-updating display." },
  { title: "CSS Grid photo wall", difficulty: "Medium", category: "CSS", text: "Recreate a responsive masonry-style photo grid using only CSS Grid." },
  { title: "Fetch + render list", difficulty: "Medium", category: "React", text: "Fetch data from a public API and render it as a searchable, filterable list." },
  { title: "Custom useLocalStorage hook", difficulty: "Medium", category: "React", text: "Write a reusable React hook that syncs state with localStorage." },
  { title: "Binary search", difficulty: "Medium", category: "Algorithms", text: "Implement binary search on a sorted array without using built-in search methods." },
  { title: "Balanced brackets", difficulty: "Medium", category: "Algorithms", text: "Write a function that checks whether a string of brackets ( { [ is balanced." },
  { title: "Throttle scroll events", difficulty: "Medium", category: "JavaScript", text: "Implement a throttle(fn, limit) utility and use it to log scroll position." },
  { title: "REST API with Express", difficulty: "Hard", category: "Backend", text: "Build a small CRUD REST API for a 'notes' resource using Express and an in-memory store." },
  { title: "JWT auth middleware", difficulty: "Hard", category: "Backend", text: "Write Express middleware that verifies a JWT and attaches the decoded user to the request." },
  { title: "Recursive file tree", difficulty: "Hard", category: "Algorithms", text: "Write a function that recursively prints a nested folder/file structure as a tree." },
  { title: "Memoize a function", difficulty: "Hard", category: "JavaScript", text: "Implement a generic memoize(fn) that caches results based on arguments." },
  { title: "Kanban drag & drop", difficulty: "Hard", category: "UI", text: "Build a 3-column kanban board where cards can be dragged between columns." },
  { title: "Rate limiter", difficulty: "Hard", category: "Backend", text: "Implement a simple in-memory rate limiter (e.g. 5 requests per 10 seconds per IP)." },
  { title: "Linked list reversal", difficulty: "Medium", category: "Algorithms", text: "Reverse a singly linked list in place, without converting it to an array." },
  { title: "Form validation from scratch", difficulty: "Easy", category: "UI", text: "Build a signup form with client-side validation and inline error messages, no libraries." },
  { title: "Word frequency counter", difficulty: "Easy", category: "Strings", text: "Given a block of text, return the top 5 most frequent words." },
  { title: "Dark mode toggle", difficulty: "Easy", category: "CSS", text: "Add a dark/light theme toggle using CSS variables and localStorage persistence." },
  { title: "Paginate an array", difficulty: "Easy", category: "Arrays", text: "Write a function that paginates an array given a page number and page size." },
  { title: "Deep clone an object", difficulty: "Medium", category: "JavaScript", text: "Implement deepClone(obj) that handles nested objects and arrays without JSON tricks." },
  { title: "Event emitter", difficulty: "Medium", category: "JavaScript", text: "Build a minimal EventEmitter class with on/off/emit methods." },
  { title: "Infinite scroll list", difficulty: "Medium", category: "React", text: "Build a list that loads more items automatically as the user scrolls near the bottom." },
  { title: "SQL: top customers", difficulty: "Medium", category: "SQL", text: "Write a query that returns the top 5 customers by total order value." },
  { title: "Tic-tac-toe with win detection", difficulty: "Medium", category: "UI", text: "Build tic-tac-toe with a working win/draw detector, no external state library." },
];

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function formatDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function getTodaysChallenge(date = new Date()) {
  const idx = dayOfYear(date) % CHALLENGE_BANK.length;
  return { ...CHALLENGE_BANK[idx], dateKey: formatDateKey(date) };
}

const COMPLETED_KEY = "skillpath_challenge_dates";

export function getCompletedDates() {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isChallengeCompleted(dateKey) {
  return getCompletedDates().includes(dateKey);
}

export function markChallengeComplete(dateKey) {
  const dates = new Set(getCompletedDates());
  dates.add(dateKey);
  const arr = Array.from(dates);
  localStorage.setItem(COMPLETED_KEY, JSON.stringify(arr));
  return arr;
}

// Streak = consecutive days (ending today or yesterday) present in the set.
export function computeStreak(date = new Date()) {
  const completed = new Set(getCompletedDates());
  let streak = 0;
  let cursor = new Date(date);

  // If today isn't done yet, streak counts up to yesterday.
  if (!completed.has(formatDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (completed.has(formatDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
