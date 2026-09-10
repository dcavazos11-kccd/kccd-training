import { useState } from "react";
import { sections } from "@/data/courseData";
import CourseProgress from "@/components/CourseProgress";
import SectionContent from "@/components/SectionContent";
import TrueFalseQuiz from "@/components/TrueFalseQuiz";
import MultipleChoiceQuiz from "@/components/MultipleChoiceQuiz";
import Certificate from "@/components/Certificate";
import WelcomePage from "@/components/WelcomePage";
import kccdLogo from "@/assets/kccd-logo.png";
import kccdSchoolsLogo from "@/assets/kccd-schools-logo.png";
import { Menu, X } from "lucide-react";

type View = 'welcome' | 'content' | 'quiz' | 'certificate';

const Index = () => {
  const [currentSection, setCurrentSection] = useState(1);
  const [completedSections, setCompletedSections] = useState<number[]>([]);
  const [view, setView] = useState<View>('welcome');
  const [userName, setUserName] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const section = sections.find(s => s.id === currentSection)!;

  const handleCompleteSection = () => {
    if (!completedSections.includes(currentSection)) {
      setCompletedSections(prev => [...prev, currentSection]);
    }
    if (currentSection < sections.length) {
      setCurrentSection(currentSection + 1);
      setView('content');
    } else {
      setView('certificate');
    }
  };

  const handleSelectSection = (id: number) => {
    setCurrentSection(id);
    setView('content');
    setSidebarOpen(false);
  };

  if (!nameSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl shadow-lg border p-8 max-w-2xl w-full text-center space-y-6">
          <img
            src={kccdSchoolsLogo}
            alt="Kern Community College District colleges"
            className="w-full h-auto mx-auto"
          />
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Screening Committee Training</h1>
            <p className="text-muted-foreground mt-2">Kern Community College District</p>
          </div>
          <div className="text-left space-y-2">
            <label className="text-sm font-medium text-foreground">Enter your full name</label>
            <input
              type="text"
              value={userName}
              onChange={e => setUserName(e.target.value)}
              placeholder="e.g. Jane Smith"
              className="w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-xs text-muted-foreground">This name will appear on your certificate of completion.</p>
          </div>
          <button
            onClick={() => userName.trim() && setNameSubmitted(true)}
            disabled={!userName.trim()}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-lg hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Begin Training
          </button>
        </div>
      </div>
    );
  }

  if (view === 'welcome') {
    return <WelcomePage userName={userName} onStart={() => setView('content')} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-4 shadow-md sticky top-0 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-1"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <img src={kccdLogo} alt="KCCD" className="h-10 hidden sm:block" />
        <div className="flex-1 min-w-0">
          <h1 className="font-heading font-bold text-lg truncate">Screening Committee Training</h1>
          <p className="text-xs opacity-80 hidden sm:block">Kern Community College District</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs opacity-80">Progress</div>
          <div className="font-heading font-bold">{completedSections.length}/{sections.length}</div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-muted">
        <div
          className="h-full bg-secondary transition-all duration-500"
          style={{ width: `${(completedSections.length / sections.length) * 100}%` }}
        />
      </div>

      <div className="flex flex-1 relative">
        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-[60px] left-0 h-[calc(100vh-60px)] w-72 bg-card border-r p-4 overflow-y-auto z-40
          transition-transform lg:translate-x-0 shrink-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="mb-4">
            <p className="text-xs font-heading uppercase tracking-wider text-muted-foreground mb-1">Course Sections</p>
          </div>
          <CourseProgress
            currentSection={currentSection}
            completedSections={completedSections}
            onSelectSection={handleSelectSection}
          />
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-foreground/20 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-8 max-w-3xl mx-auto w-full">
          {view === 'certificate' ? (
            <Certificate userName={userName} />
          ) : view === 'quiz' ? (
            section.type === 'tf' ? (
              <TrueFalseQuiz
                key={section.id}
                questions={section.tfQuestions!}
                sectionTitle={section.title}
                onComplete={handleCompleteSection}
              />
            ) : (
              <MultipleChoiceQuiz
                key={section.id}
                questions={section.mcQuestions!}
                sectionTitle={section.title}
                passRate={section.passRate!}
                onComplete={handleCompleteSection}
              />
            )
          ) : (
            <SectionContent
              key={section.id}
              section={section}
              onStartQuiz={() => setView('quiz')}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
