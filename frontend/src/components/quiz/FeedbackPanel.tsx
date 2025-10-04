interface FeedbackPanelProps {
  show: boolean;
  isCorrect: boolean;
  explanation: string;
  reference: string;
  correctAnswer?: string;
  onChallenge: () => void;
}

const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  show,
  isCorrect,
  explanation,
  reference,
  correctAnswer,
  onChallenge
}) => {
  if (!show) return null;

  return (
    <div className={`mt-6 rounded-2xl border ${isCorrect ? 'border-success/40 bg-success/10' : 'border-danger/40 bg-danger/10'} p-4`}
    >
      <p className={`font-semibold ${isCorrect ? 'text-success' : 'text-danger'}`}>
        {isCorrect ? 'ตอบถูกต้อง! เยี่ยมมาก' : 'ตอบไม่ถูกต้อง ลองดูเฉลย'}
      </p>
      {!isCorrect && correctAnswer && (
        <p className="mt-2 text-sm font-semibold text-slate-800">คำตอบที่ถูกต้อง: {correctAnswer}</p>
      )}
      <p className="mt-2 text-sm text-slate-700">{explanation}</p>
      <p className="mt-1 text-xs text-slate-500">อ้างอิง: {reference}</p>
      <button
        onClick={onChallenge}
        className="mt-3 rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/10"
      >
        แย้งคำตอบ
      </button>
    </div>
  );
};

export default FeedbackPanel;
