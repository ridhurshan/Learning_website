import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { mockTopics, mockCourses } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | null>(null);
  const [topic, setTopic] = useState(mockTopics[id] || null);
  const course = mockCourses.find((c) => c.id === id);

  useEffect(() => {
    if (id && mockTopics[id]) {
      const topicData = mockTopics[id];
      setTopic(topicData);
      if (topicData.subtopics.length > 0) {
        setSelectedSubtopic(topicData.subtopics[0].id);
      }
    }
  }, [id]);

  if (!course || !topic) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Course not found</p>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mt-4"
          >
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  const selectedSubtopicData = topic.subtopics.find(
    (st) => st.id === selectedSubtopic
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Course Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Courses
            </Button>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {course.title}
            </h1>
            <p className="text-muted-foreground">
              Instructor: {course.instructor}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex h-[calc(100vh-180px)] overflow-hidden">
        {/* Left Sidebar - Subtopics */}
        <aside className="w-64 border-r border-border overflow-y-auto bg-card">
          <div className="p-6">
            <h2 className="font-bold text-foreground mb-4 text-lg">
              Course Topics
            </h2>
            <nav className="space-y-2">
              {topic.subtopics.map((subtopic) => (
                <button
                  key={subtopic.id}
                  onClick={() => setSelectedSubtopic(subtopic.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 text-sm font-medium ${
                    selectedSubtopic === subtopic.id
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span>{subtopic.title}</span>
                    {subtopic.duration && (
                      <span className="text-xs opacity-75">
                        {subtopic.duration}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {selectedSubtopicData ? (
            <div className="p-8">
              {/* Video Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  {selectedSubtopicData.title}
                </h3>

                {/* YouTube Video Embed */}
                <div className="relative w-full bg-black rounded-lg overflow-hidden mb-6 aspect-video">
                  <iframe
                    className="w-full h-full"
                    src={selectedSubtopicData.videoUrl}
                    title={selectedSubtopicData.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Notes Section */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h4 className="text-xl font-bold text-foreground mb-4">
                  📝 Course Notes
                </h4>
                <div className="prose prose-invert max-w-none dark:prose-invert">
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedSubtopicData.notes}
                  </p>
                </div>

                {/* Additional Resources */}
                <div className="mt-8 pt-8 border-t border-border">
                  <h5 className="font-semibold text-foreground mb-4">
                    Key Takeaways:
                  </h5>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Understand the core concepts presented in this topic</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Practice the techniques shown in the video</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Complete exercises to reinforce your learning</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Navigation */}
              <div className="mt-8 flex gap-4">
                {topic.subtopics.length > 1 && (
                  <>
                    {topic.subtopics.findIndex(
                      (st) => st.id === selectedSubtopic
                    ) > 0 && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          const currentIndex = topic.subtopics.findIndex(
                            (st) => st.id === selectedSubtopic
                          );
                          setSelectedSubtopic(
                            topic.subtopics[currentIndex - 1].id
                          );
                          window.scrollTo(0, 0);
                        }}
                      >
                        ← Previous Topic
                      </Button>
                    )}

                    {topic.subtopics.findIndex(
                      (st) => st.id === selectedSubtopic
                    ) <
                      topic.subtopics.length - 1 && (
                      <Button
                        onClick={() => {
                          const currentIndex = topic.subtopics.findIndex(
                            (st) => st.id === selectedSubtopic
                          );
                          setSelectedSubtopic(
                            topic.subtopics[currentIndex + 1].id
                          );
                          window.scrollTo(0, 0);
                        }}
                      >
                        Next Topic →
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">
                No topics available for this course
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
