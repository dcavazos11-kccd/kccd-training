import type { Section, ContentBlock } from "@/data/courseData";
import { BookOpen, AlertTriangle, Info, Lightbulb } from "lucide-react";

interface SectionContentProps {
  section: Section;
  onStartQuiz: () => void;
}

const calloutConfig = {
  warning: { icon: AlertTriangle, bg: 'bg-destructive/5', border: 'border-destructive/20', iconColor: 'text-destructive', titleColor: 'text-destructive' },
  info: { icon: Info, bg: 'bg-primary/5', border: 'border-primary/20', iconColor: 'text-primary', titleColor: 'text-primary' },
  tip: { icon: Lightbulb, bg: 'bg-secondary/10', border: 'border-secondary/30', iconColor: 'text-secondary', titleColor: 'text-secondary-foreground' },
};

const renderBlock = (block: ContentBlock, i: number) => {
  switch (block.type) {
    case 'heading':
      return (
        <h3 key={i} className="text-lg font-heading font-bold text-foreground mt-6 mb-2 border-b border-border pb-2">
          {block.text}
        </h3>
      );
    case 'paragraph':
      return (
        <p key={i} className="text-foreground leading-relaxed">
          {block.text}
        </p>
      );
    case 'bullets':
      return (
        <ul key={i} className="space-y-2 pl-1">
          {block.items!.map((item, j) => (
            <li key={j} className="flex gap-3 text-foreground leading-relaxed">
              <span className="text-secondary font-bold mt-0.5 shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'keyterm': {
      return (
        <div key={i} className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
          <p className="font-heading font-semibold text-foreground mb-1">{block.label}</p>
          <p className="text-foreground/80 text-sm leading-relaxed">{block.text}</p>
        </div>
      );
    }
    case 'callout': {
      const config = calloutConfig[block.variant || 'info'];
      const Icon = config.icon;
      return (
        <div key={i} className={`${config.bg} border ${config.border} rounded-xl p-5 flex gap-4`}>
          <Icon className={`w-6 h-6 ${config.iconColor} shrink-0 mt-0.5`} />
          <div>
            {block.label && <p className={`font-heading font-bold text-sm mb-1 ${config.titleColor}`}>{block.label}</p>}
            <p className="text-foreground/90 text-sm leading-relaxed">{block.text}</p>
          </div>
        </div>
      );
    }
    default:
      return null;
  }
};

const SectionContent = ({ section, onStartQuiz }: SectionContentProps) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary font-heading font-bold text-primary-foreground text-lg shrink-0">
          {section.id}
        </div>
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">{section.title}</h2>
          <p className="text-sm text-muted-foreground">{section.subtitle}</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <BookOpen className="w-5 h-5" />
          <span className="font-heading font-semibold text-sm uppercase tracking-wide">Section Material</span>
        </div>
        {section.content.map((block, i) => renderBlock(block, i))}
      </div>

      <button
        onClick={onStartQuiz}
        className="w-full py-4 rounded-xl bg-secondary text-secondary-foreground font-heading font-bold text-lg hover:brightness-105 transition-all shadow-md"
      >
        {section.type === 'tf' ? 'Start True/False Quiz' : 'Start Final Assessment'}
      </button>
    </div>
  );
};

export default SectionContent;
