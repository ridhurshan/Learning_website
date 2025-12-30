import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-foreground">EduLearn</h1>
              <p className="text-xs text-muted-foreground">Learn Anywhere</p>
            </div>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
