import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  instructor?: string;
}

export default function CourseCard({
  id,
  title,
  description,
  imageUrl,
  instructor,
}: CourseCardProps) {
  return (
    <Link to={`/course/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer h-full flex flex-col bg-card border-border">
        {/* Course Image */}
        <div className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white text-4xl font-bold opacity-50">
                📚
              </span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="flex-1 flex flex-col p-4">
          <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">
            {title}
          </h3>

          <p className="text-sm text-muted-foreground mb-3 flex-1 line-clamp-3">
            {description}
          </p>

          {instructor && (
            <p className="text-xs text-secondary font-medium mb-4">
              Instructor: {instructor}
            </p>
          )}

          {/* Footer with CTA */}
          <div className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            <span>View Course</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
