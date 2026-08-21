import { useState } from "react";
import type { TFQuestion } from "@/data/courseData";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

interface TrueFalseQuizProps {
  questions: TFQuestion[];
  sectionTitle: string;
  onComplete: () => void;
}

const TrueFalseQuiz = ({ questions, sectionTitle, onComplete }: TrueFalseQuizProps) => {
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const allCorrect = questions.every(q => answers[q.id] === q.answer);
  const answeredAll = questions.every(q => answers[q.id] !== undefined && answers[q.id] !== null);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-xl font-heading font-bold text-foreground">
        {sectionTitle} — True or False
      </h2>
      {!allCorrect && submitted && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 text-destructive font-medium">
          Some answers are incorrect. Review the explanations below and try again.
        </div>
      )}
      {allCorrect && submitted && (
        <div className="bg-success/10 border border-success/30 rounded-xl p-4 text-success font-medium">
          🎉 All correct! You may proceed to the next section.
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, i) => {
          const userAnswer = answers[q.id];
          const isCorrect = submitted && userAnswer === q.answer;
          const isWrong = submitted && userAnswer !== undefined && userAnswer !== null && userAnswer !== q.answer;

          return (
            <div
              key={q.id}
              className={`bg-card rounded-xl border p-5 shadow-sm transition-all ${
                isCorrect ? 'border-success/50 bg-success/5' :
                isWrong ? 'border-destructive/50 bg-destructive/5' : ''
              }`}
            >
              <p className="font-medium text-foreground mb-3">
                <span className="text-muted-foreground mr-2">{i + 1}.</span>
                {q.statement}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: true }))}
                  disabled={submitted}
                  className={`px-6 py-2 rounded-lg font-heading font-semibold text-sm transition-all ${
                    userAnswer === true
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  } ${submitted ? 'cursor-not-allowed opacity-80' : ''}`}
                >
                  True
                </button>
                <button
                  onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: false }))}
                  disabled={submitted}
                  className={`px-6 py-2 rounded-lg font-heading font-semibold text-sm transition-all ${
                    userAnswer === false
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  } ${submitted ? 'cursor-not-allowed opacity-80' : ''}`}
                >
                  False
                </button>
                {submitted && (
                  <span className="flex items-center ml-auto">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    ) : (
                      <XCircle className="w-6 h-6 text-destructive" />
                    )}
                  </span>
                )}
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
            Submit Answers
          </button>
        )}
        {submitted && !allCorrect && (
          <button
            onClick={handleRetry}
            className="flex-1 py-3 rounded-xl bg-secondary text-secondary-foreground font-heading font-bold text-lg hover:brightness-105 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        )}
        {submitted && allCorrect && (
          <button
            onClick={onComplete}
            className="flex-1 py-3 rounded-xl bg-success text-success-foreground font-heading font-bold text-lg hover:brightness-110 transition-all"
          >
            Continue to Next Section →
          </button>
        )}
      </div>
    </div>
  );
};

export default TrueFalseQuiz;
