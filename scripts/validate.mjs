import { lessons, personas } from "../src/data/course.js";

const errors = [];
const ids = new Set();
const required = ["id", "track", "status", "level", "title", "summary", "lastReviewed", "sources"];
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

for (const lesson of lessons) {
  for (const key of required) {
    if (lesson[key] === undefined || lesson[key] === null || lesson[key] === "") {
      errors.push(`${lesson.id || "unknown"}: missing ${key}`);
    }
  }
  if (ids.has(lesson.id)) errors.push(`duplicate lesson id: ${lesson.id}`);
  ids.add(lesson.id);
  if (!['core', 'israel'].includes(lesson.track)) errors.push(`${lesson.id}: invalid track`);
  if (!['draft', 'published'].includes(lesson.status)) errors.push(`${lesson.id}: invalid status`);
  if (!isoDate.test(lesson.lastReviewed)) errors.push(`${lesson.id}: lastReviewed must use YYYY-MM-DD`);
  if (!Array.isArray(lesson.sources) || lesson.sources.length === 0) errors.push(`${lesson.id}: at least one source required`);
  for (const source of lesson.sources || []) {
    try {
      const url = new URL(source);
      if (url.protocol !== 'https:') errors.push(`${lesson.id}: source must use HTTPS`);
    } catch {
      errors.push(`${lesson.id}: invalid source URL: ${source}`);
    }
  }
}

for (const [key, persona] of Object.entries(personas)) {
  for (const lessonId of persona.recommended) {
    if (!ids.has(lessonId)) errors.push(`persona ${key}: unknown lesson ${lessonId}`);
  }
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Validated ${lessons.length} lessons and ${Object.keys(personas).length} learner profiles.`);
