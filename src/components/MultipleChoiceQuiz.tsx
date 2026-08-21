import { useState } from "react";
import type { MCQuestion } from "@/data/courseData";
import { CheckCircle2, XCircle, Award, RotateCcw } from "lucide-react";

interface MultipleChoiceQuizProps {
  questions: MCQuestion[];
  sectionTitle: string;
  passRate: number;
  onComplete: () => void;
}

const MultipleChoiceQuiz = ({ questions, sectionTitle, passRate, onComplete }: MultipleChoiceQuizProps) => {
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredAll = questions.every(q => answers[q.id] !== undefined && answers[q.id] !== null);
  const correctCount = questions.filter(q => answers[q.id] === q.correctIndex).length;
  const score = Math.round((correctCount / questions.length) * 100);
  const passed = score >= passRate;

  const handleSubmit = () => setSubmitted(true);

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-heading font-bold text-foreground">
          {sectionTitle} — Final Assessment
        </h2>
        <span className="text-sm text-muted-foreground font-medium bg-muted px-3 py-1 rounded-full">
          Pass rate: {passRate}%
        </span>
      </div>

      {submitted && (
        <div className={`rounded-xl p-5 border ${passed ? 'bg-success/10 border-success/30' : 'bg-destructive/10 border-destructive/30'}`}>
          <div className="flex items-center gap-3">
            {passed ? <Award className="w-8 h-8 text-success" /> : <XCircle className="w-8 h-8 text-destructive" />}
            <div>
              <p className={`font-heading font-bold text-lg ${passed ? 'text-success' : 'text-destructive'}`}>
                Score: {score}% ({correctCount}/{questions.length})
              </p>
              <p className="text-sm text-muted-foreground">
                {passed ? "Congratulations! You passed the assessment!" : `You need ${passRate}% to pass. Review and try again.`}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-5">
        {questions.map((q, i) => {
          const userAnswer = answers[q.id];
          const isCorrect = submitted && userAnswer === q.correctIndex;
          const isWrong = submitted && userAnswer !== undefined && userAnswer !== null && userAnswer !== q.correctIndex;

          return (
            <div key={q.id} className={`bg-card rounded-xl border p-5 shadow-sm transition-all ${
              isCorrect ? 'border-success/50' : isWrong ? 'border-destructive/50' : ''
            }`}>
              <p className="font-medium text-foreground mb-4">
                <span className="text-muted-foreground mr-2">{i + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isSelected = userAnswer === oi;
                  const showCorrect = submitted && oi === q.correctIndex;
                  const showWrong = submitted && isSelected && oi !== q.correctIndex;

                  return (
                    <button
                      key={oi}
                      onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: oi }))}
                      disabled={submitted}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-center gap-3 ${
                        showCorrect ? 'border-success bg-success/10 text-foreground' :
                        showWrong ? 'border-destructive bg-destructive/10 text-foreground' :
                        isSelected ? 'border-primary bg-primary/10 text-foreground' :
                        'border-border hover:border-primary/40 text-foreground'
                      } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        showCorrect ? 'bg-success text-success-foreground' :
                        showWrong ? 'bg-destructive text-destructive-foreground' :
                        isSelected ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {showCorrect && <CheckCircle2 className="w-5 h-5 text-success shrink-0" />}
                      {showWrong && <XCircle className="w-5 h-5 text-destructive shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {submitted && isWrong && (
                <p className="mt-3 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={!answeredAll}
            className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-lg hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Assessment
          </button>
        )}
        {submitted && !passed && (
          <button
            onClick={handleRetry}
            className="flex-1 py-3 rounded-xl bg-secondary text-secondary-foreground font-heading font-bold text-lg hover:brightness-105 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Retake Assessment
          </button>
        )}
        {submitted && passed && (
          <button
            onClick={onComplete}
            className="flex-1 py-3 rounded-xl bg-success text-success-foreground font-heading font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            <Award className="w-5 h-5" />
            View Certificate
          </button>
        )}
      </div>
    </div>
  );
};

export default MultipleChoiceQuiz;
