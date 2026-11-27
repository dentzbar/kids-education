// Registry of all courses shown on the home screen. Add new courses here.
import soccer from './soccer/course.js';

export const COURSES = [soccer];
export function course(id) { return COURSES.find((c) => c.id === id); }
