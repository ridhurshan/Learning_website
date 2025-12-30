import Header from "@/components/Header";
import CourseCard from "@/components/CourseCard";
import { mockCourses } from "@/lib/mockData";
import { useState, useEffect } from "react";

export default function Index() {
  const [courses, setCourses] = useState(mockCourses);

  useEffect(() => {
    // In production, fetch from your Google Sheets API here
    // For now, using mock data
    setCourses(mockCourses);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-12 md:py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Learn Anything, Anywhere
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of high-quality video courses with detailed
              notes and interactive learning materials.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
            Featured Courses
          </h3>
          <p className="text-muted-foreground mt-2">
            {courses.length} courses available
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>

        {courses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No courses available yet. Check back soon!
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
