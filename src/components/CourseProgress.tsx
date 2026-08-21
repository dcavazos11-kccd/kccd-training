import { sections } from "@/data/courseData";
import { CheckCircle2, Circle, Lock } from "lucide-react";

interface CourseProgressProps {
  currentSection: number;
  completedSections: number[];
  onSelectSection: (id: number) => void;
}

const CourseProgress = ({ currentSection, completedSections, onSelectSection }: CourseProgressProps) => {
  return (
    <nav className="space-y-1">
      {sections.map((section) => {
        const isCompleted = completedSections.includes(section.id);
        const isCurrent = currentSection === section.id;
        const isUnlocked = section.id === 1 || completedSections.includes(section.id - 1);

        return (
          <button
            key={section.id}
            onClick={() => isUnlocked && onSelectSection(section.id)}
            disabled={!isUnlocked}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all text-sm ${
              isCurrent
                ? 'bg-primary/10 text-primary font-semibold border border-primary/20'
                : isCompleted
                ? 'text-success hover:bg-success/5'
                : isUnlocked
                ? 'text-foreground hover:bg-muted'
                : 'text-muted-foreground/50 cursor-not-allowed'
            }`}
          >
            <span className="shrink-0">
              {isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-success" />
              ) : isUnlocked ? (
                <Circle className="w-5 h-5" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
            </span>
            <span className="truncate">
              <span className="text-muted-foreground mr-1">{section.id}.</span>
              {section.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default CourseProgress;
