export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  instructor: string;
}

export interface Topic {
  id: string;
  courseId: string;
  title: string;
  subtopics: Subtopic[];
}

export interface Subtopic {
  id: string;
  topicId: string;
  title: string;
  videoUrl: string;
  notes: string;
  duration?: string;
}

// Mock courses data - replace with API call
export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Web Development Fundamentals",
    description:
      "Learn the basics of HTML, CSS, and JavaScript to build modern web applications.",
    imageUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    instructor: "John Smith",
  },
  {
    id: "2",
    title: "React & TypeScript Mastery",
    description:
      "Master React with TypeScript and build scalable, production-ready applications.",
    imageUrl:
      "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400&h=300&fit=crop",
    instructor: "Sarah Johnson",
  },
  {
    id: "3",
    title: "Advanced CSS & Animations",
    description:
      "Create stunning visual effects and animations with modern CSS techniques.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f70d504d0?w=400&h=300&fit=crop",
    instructor: "Mike Chen",
  },
  {
    id: "4",
    title: "Backend Development with Node.js",
    description:
      "Build robust server-side applications using Node.js and Express.",
    imageUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    instructor: "Emma Wilson",
  },
  {
    id: "5",
    title: "Database Design & SQL",
    description:
      "Learn database design principles and SQL to manage data effectively.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop",
    instructor: "David Brown",
  },
  {
    id: "6",
    title: "Mobile App Development",
    description:
      "Build beautiful and responsive mobile applications for iOS and Android.",
    imageUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    instructor: "Lisa Anderson",
  },
];

// Mock course content data
export const mockTopics: Record<string, Topic> = {
  "1": {
    id: "1",
    courseId: "1",
    title: "Web Development Fundamentals",
    subtopics: [
      {
        id: "1-1",
        topicId: "1",
        title: "Introduction to HTML",
        videoUrl: "https://www.youtube.com/embed/HcOc7P5BMi4",
        notes: "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It provides the structure for web content.",
        duration: "12:34",
      },
      {
        id: "1-2",
        topicId: "1",
        title: "CSS Basics",
        videoUrl: "https://www.youtube.com/embed/OXGznpKZ_sA",
        notes: "CSS is used to style and layout web pages. Learn how to use selectors, properties, and values to create beautiful designs.",
        duration: "15:20",
      },
      {
        id: "1-3",
        topicId: "1",
        title: "JavaScript Fundamentals",
        videoUrl: "https://www.youtube.com/embed/jS4aFq5-91o",
        notes: "JavaScript is a programming language that enables interactive web pages. Master variables, functions, and DOM manipulation.",
        duration: "18:45",
      },
    ],
  },
  "2": {
    id: "2",
    courseId: "2",
    title: "React & TypeScript Mastery",
    subtopics: [
      {
        id: "2-1",
        topicId: "2",
        title: "React Basics",
        videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
        notes: "React is a JavaScript library for building user interfaces. Learn about components, props, and state management.",
        duration: "14:12",
      },
      {
        id: "2-2",
        topicId: "2",
        title: "TypeScript Introduction",
        videoUrl: "https://www.youtube.com/embed/BwuLxPH8IDs",
        notes: "TypeScript is a typed superset of JavaScript that improves code quality and developer experience.",
        duration: "16:30",
      },
      {
        id: "2-3",
        topicId: "2",
        title: "Hooks & State Management",
        videoUrl: "https://www.youtube.com/embed/TNhaISOUy6Q",
        notes: "Learn React Hooks and state management patterns to build complex applications efficiently.",
        duration: "20:15",
      },
    ],
  },
};
