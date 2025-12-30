import { Course, Topic, Subtopic } from "@/lib/mockData";

/**
 * Google Sheets API Client
 * 
 * This is a template for integrating with Google Sheets as a backend.
 * To use this in production:
 * 
 * 1. Set up a Google Sheets document with the following structure:
 *    - Courses sheet: id, title, description, imageUrl, instructor
 *    - Topics sheet: id, courseId, title
 *    - Subtopics sheet: id, topicId, title, videoUrl, notes, duration
 * 
 * 2. Expose the sheets via Google Apps Script (https://script.google.com)
 * 
 * 3. Set the API_BASE_URL below to your deployed Google Apps Script URL
 */

const API_BASE_URL = import.meta.env.VITE_GOOGLE_SHEETS_API_URL || "";

/**
 * Fetch all courses from Google Sheets
 */
export async function fetchCourses(): Promise<Course[]> {
  try {
    if (!API_BASE_URL) {
      console.warn("VITE_GOOGLE_SHEETS_API_URL not configured. Using mock data.");
      return [];
    }

    const response = await fetch(`${API_BASE_URL}?action=getCourses`);
    if (!response.ok) throw new Error("Failed to fetch courses");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
}

/**
 * Fetch a single course by ID
 */
export async function fetchCourseById(courseId: string): Promise<Course | null> {
  try {
    if (!API_BASE_URL) return null;

    const response = await fetch(
      `${API_BASE_URL}?action=getCourse&courseId=${courseId}`
    );
    if (!response.ok) throw new Error("Failed to fetch course");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching course:", error);
    return null;
  }
}

/**
 * Fetch all topics for a course
 */
export async function fetchCourseTopics(courseId: string): Promise<Topic[]> {
  try {
    if (!API_BASE_URL) return [];

    const response = await fetch(
      `${API_BASE_URL}?action=getTopics&courseId=${courseId}`
    );
    if (!response.ok) throw new Error("Failed to fetch topics");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching topics:", error);
    return [];
  }
}

/**
 * Fetch a single topic with all its subtopics
 */
export async function fetchTopicDetails(
  topicId: string
): Promise<Topic | null> {
  try {
    if (!API_BASE_URL) return null;

    const response = await fetch(
      `${API_BASE_URL}?action=getTopicDetails&topicId=${topicId}`
    );
    if (!response.ok) throw new Error("Failed to fetch topic details");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching topic details:", error);
    return null;
  }
}

/**
 * Fetch all subtopics for a topic
 */
export async function fetchSubtopics(topicId: string): Promise<Subtopic[]> {
  try {
    if (!API_BASE_URL) return [];

    const response = await fetch(
      `${API_BASE_URL}?action=getSubtopics&topicId=${topicId}`
    );
    if (!response.ok) throw new Error("Failed to fetch subtopics");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching subtopics:", error);
    return [];
  }
}

/**
 * Fetch a single subtopic
 */
export async function fetchSubtopic(subtopicId: string): Promise<Subtopic | null> {
  try {
    if (!API_BASE_URL) return null;

    const response = await fetch(
      `${API_BASE_URL}?action=getSubtopic&subtopicId=${subtopicId}`
    );
    if (!response.ok) throw new Error("Failed to fetch subtopic");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching subtopic:", error);
    return null;
  }
}

/**
 * Create a new course (Admin function)
 */
export async function createCourse(course: Course): Promise<Course | null> {
  try {
    if (!API_BASE_URL) return null;

    const response = await fetch(`${API_BASE_URL}?action=createCourse`, {
      method: "POST",
      body: JSON.stringify(course),
    });
    if (!response.ok) throw new Error("Failed to create course");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating course:", error);
    return null;
  }
}

/**
 * Update a course (Admin function)
 */
export async function updateCourse(
  courseId: string,
  updates: Partial<Course>
): Promise<Course | null> {
  try {
    if (!API_BASE_URL) return null;

    const response = await fetch(`${API_BASE_URL}?action=updateCourse`, {
      method: "POST",
      body: JSON.stringify({ courseId, ...updates }),
    });
    if (!response.ok) throw new Error("Failed to update course");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating course:", error);
    return null;
  }
}

/**
 * Delete a course (Admin function)
 */
export async function deleteCourse(courseId: string): Promise<boolean> {
  try {
    if (!API_BASE_URL) return false;

    const response = await fetch(`${API_BASE_URL}?action=deleteCourse`, {
      method: "POST",
      body: JSON.stringify({ courseId }),
    });
    if (!response.ok) throw new Error("Failed to delete course");
    return true;
  } catch (error) {
    console.error("Error deleting course:", error);
    return false;
  }
}
