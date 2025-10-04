import classNames from 'classnames';
import { Question } from '../../types/quiz';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedAnswer?: string;
  onSelect: (value: string) => void;
  onSubmit: () => void;
  timer: number;
  disabled?: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onSelect,
  onSubmit,
  timer,
  disabled
}) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          ข้อ {currentIndex + 1} / {totalQuestions}
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-900">{question.questionText}</h2>
      </div>
      <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-primary">
        เวลา {timer}s
      </div>
    </div>

    <div className="mt-6 space-y-3">
      {(['A', 'B', 'C', 'D', 'E'] as const).map((optionKey) => {
        const value = question[`option${optionKey}` as const];
        const isSelected = selectedAnswer === optionKey;
        return (
          <button
            key={optionKey}
            onClick={() => onSelect(optionKey)}
            className={classNames(
              'w-full rounded-2xl border px-4 py-4 text-left text-sm transition',
              isSelected
                ? 'border-primary bg-primary/10 text-primary shadow-lg'
                : 'border-slate-200 bg-white hover:border-primary/40 hover:bg-primary/5'
            )}
          >
            <span className="font-semibold text-slate-700">{optionKey}.</span> {value}
          </button>
        );
      })}
    </div>

    <div className="mt-8 flex items-center justify-between">
      <div className="h-2 flex-1 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
          style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
        />
      </div>
      <button
        onClick={onSubmit}
        disabled={disabled}
        className="ml-4 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        ยืนยันคำตอบ
      </button>
    </div>
  </div>
);

export default QuestionCard;
