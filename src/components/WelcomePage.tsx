import { sections } from "@/data/courseData";
import kccdSchoolsLogo from "@/assets/kccd-schools-logo.png";
import { BookOpen, Shield, Users, ClipboardList, Briefcase, Target, Clock, Award, ChevronRight } from "lucide-react";

interface WelcomePageProps {
  userName: string;
  onStart: () => void;
}

const sectionIcons = [BookOpen, Shield, Users, ClipboardList, Briefcase, Target];

const WelcomePage = ({ userName, onStart }: WelcomePageProps) => {
  const firstName = userName.split(' ')[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <img
            src={kccdSchoolsLogo}
            alt="Kern Community College District colleges"
            className="w-full max-w-3xl h-auto mx-auto mb-6 bg-white rounded-xl p-4 shadow-sm"
          />
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold mb-3">
            Welcome, {firstName}! 👋
          </h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
            Thank you for serving on a screening committee. Your participation helps ensure 
            that KCCD hires the most qualified candidates through a fair and equitable process.
          </p>
        </div>
      </div>

      {/* Gold accent bar */}
      <div className="h-1.5 bg-secondary" />

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
        {/* About this training */}
        <div className="bg-card rounded-2xl border p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-heading font-bold text-foreground mb-4">About This Training</h2>
          <p className="text-foreground leading-relaxed mb-4">
            This mandatory training prepares you to serve effectively on a screening committee at 
            Kern Community College District. You'll learn about the legal framework, confidentiality 
            requirements, diversity and bias awareness, the recruitment process, HR's role, and your 
            responsibilities as a committee member.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-4">
              <Clock className="w-8 h-8 text-primary shrink-0" />
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">Duration</p>
                <p className="text-muted-foreground text-sm">30–45 minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-4">
              <ClipboardList className="w-8 h-8 text-primary shrink-0" />
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">Sections</p>
                <p className="text-muted-foreground text-sm">6 sections with quizzes</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-4">
              <Award className="w-8 h-8 text-primary shrink-0" />
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">Certificate</p>
                <p className="text-muted-foreground text-sm">Downloadable on completion</p>
              </div>
            </div>
          </div>
        </div>

        {/* Course outline */}
        <div className="bg-card rounded-2xl border p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-heading font-bold text-foreground mb-2">Course Outline</h2>
          <p className="text-muted-foreground text-sm mb-5">
            Complete each section in order. Sections 1–5 include True/False quizzes (unlimited retries). 
            Section 6 has a 10-question multiple-choice assessment requiring 80% to pass.
          </p>
          <div className="space-y-3">
            {sections.map((section, i) => {
              const Icon = sectionIcons[i] || BookOpen;
              return (
                <div key={section.id} className="flex items-center gap-4 bg-muted/30 hover:bg-muted/60 transition-colors rounded-xl p-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-semibold text-foreground text-sm">
                      <span className="text-muted-foreground mr-1.5">Section {section.id}:</span>
                      {section.title}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5 truncate">{section.subtitle}</p>
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full shrink-0">
                    {section.type === 'tf' ? '3 T/F' : '10 MC'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* How it works */}
        <div className="bg-card rounded-2xl border p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-heading font-bold text-foreground mb-4">How It Works</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { step: "1", title: "Read the material", desc: "Each section presents key concepts and policies you need to know." },
              { step: "2", title: "Take the quiz", desc: "Answer questions to confirm your understanding. You can retry sections 1–5 as many times as needed." },
              { step: "3", title: "Pass the final assessment", desc: "Section 6 requires an 80% score. You may retake it until you pass." },
              { step: "4", title: "Get your certificate", desc: "Once complete, download your personalized certificate of completion." },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-heading font-bold text-sm shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">{item.title}</p>
                  <p className="text-muted-foreground text-sm mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-lg hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2"
        >
          Begin Training
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
