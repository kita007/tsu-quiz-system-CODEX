import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import QuestionCard from '../components/quiz/QuestionCard';
import FeedbackPanel from '../components/quiz/FeedbackPanel';
import { Question } from '../types/quiz';
import { api } from '../utils/api-client';

interface SubmitResponse {
  answer: {
    _id: string;
    isCorrect: boolean;
    questionId: string;
    selectedAnswer: string;
    timeSpent: number;
  };
  feedback: {
    isCorrect: boolean;
    correctAnswer: string;
    explanation: string;
    reference: string;
  };
}

const QuizPage = () => {
  const { unitId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sessionId, setSessionId] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | undefined>();
  const [feedback, setFeedback] = useState<SubmitResponse['feedback'] | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (!unitId) return;
    const startQuiz = async () => {
      const response = await api.post<{ sessionId: string; questions: Question[] }>('/quiz/start', {
        unitId
      });
      setSessionId(response.data.sessionId);
      setQuestions(response.data.questions);
    };
    void startQuiz();
  }, [unitId]);

  useEffect(() => {
    if (!sessionId) return;
    localStorage.setItem(
      'tsu-quiz-progress',
      JSON.stringify({ sessionId, unitId, currentIndex, timestamp: Date.now() })
    );
  }, [sessionId, unitId, currentIndex]);

  useEffect(() => {
    return () => {
      localStorage.removeItem('tsu-quiz-progress');
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  useEffect(() => {
    setTimer(0);
    setSelectedAnswer(undefined);
    setFeedback(null);
    setIsAnswered(false);
  }, [currentIndex]);

  const currentQuestion = useMemo(() => questions[currentIndex], [questions, currentIndex]);

  const handleSubmit = async () => {
    if (!currentQuestion || !sessionId || !selectedAnswer || isAnswered) return;

    const response = await api.post<SubmitResponse>('/quiz/answer', {
      sessionId,
      questionId: currentQuestion._id,
      selectedAnswer,
      timeSpent: timer
    });

    setFeedback(response.data.feedback);
    setIsAnswered(true);
  };

  const handleNext = async () => {
    if (!sessionId) return;

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const result = await api.post('/quiz/complete', { sessionId });
      localStorage.removeItem('tsu-quiz-progress');
      navigate(`/results/${sessionId}`, { state: result.data });
    }
  };

  if (!currentQuestion) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <QuestionCard
        question={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswer}
        onSelect={setSelectedAnswer}
        onSubmit={handleSubmit}
        timer={timer}
        disabled={!selectedAnswer || isAnswered}
      />
      <FeedbackPanel
        show={!!feedback}
        isCorrect={feedback?.isCorrect ?? false}
        explanation={feedback?.explanation ?? ''}
        reference={feedback?.reference ?? ''}
        correctAnswer={feedback?.correctAnswer}
        onChallenge={() => alert('ขอบคุณสำหรับความคิดเห็น ทีมงานจะตรวจสอบคำถามนี้อีกครั้ง')}
      />
      {feedback && (
        <div className="flex items-center justify-end">
          <button
            onClick={handleNext}
            className="rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30"
          >
            {currentIndex + 1 === questions.length ? 'ดูผลลัพธ์' : 'ข้อถัดไป'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
