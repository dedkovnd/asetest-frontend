import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearDictationResults } from '../../store/dictationSlice';
import ResultText from '../ResultText/ResultText';
import parseText from '../../utils/parseText';
import './PageResult.scss';

const PageResult = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const dictationId = parseInt(id);
  
  const [text, setText] = useState('');
  const [spentTime, setSpentTime] = useState(0);
  
  const results = useSelector((state) => state.dictation.results[dictationId] || {});
  const user = useSelector((state) => state.user);
  
  useEffect(() => {
    const savedText = localStorage.getItem(`dictation_text_${dictationId}`);
    if (savedText) {
      setText(savedText);
    }
    
    const time = localStorage.getItem(`dictation_time_${dictationId}`);
    if (time) {
      setSpentTime(parseInt(time));
    }
  }, [dictationId]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };
  
  const getStatistics = () => {
    if (!text) {
      return { total: 0, answered: 0, correct: 0, percent: 0 };
    }
    
    const parsed = parseText(text);
    const questions = parsed.filter(p => p.type === 'question');
    const total = questions.length;
    
    let answered = 0;
    let correct = 0;
    
    questions.forEach(question => {
      const result = results[question.id];
      if (result) {
        answered++;
        if (result.isCorrect) {
          correct++;
        }
      }
    });
    
    return {
      total,
      answered,
      correct,
      percent: total > 0 ? (correct / total) * 100 : 0
    };
  };
  
  const stats = getStatistics();
  const isTimeExpired = spentTime >= 180;
  
  const getGreeting = () => {
    if (user.isRegistered && user.login) {
      return `Уважаемый(ая) ${user.login}! Спасибо, что прошли диктант!`;
    }
    return 'Уважаемый гость! Спасибо, что прошли диктант!';
  };
  
  return (
    <div className="page-result">
      <div className="page-result__container">
        <div className="page-result__header-buttons">
          <button 
            onClick={() => navigate('/')} 
            className="page-result__back-btn"
          >
            ← Вернуться на главную
          </button>
        </div>
        
        <h1 className="page-result__title">
          {getGreeting()}
        </h1>
        
        <div className="page-result__stats">
          <div className="page-result__stat">
            <span className="page-result__stat-label">Всего проверок:</span>
            <span className="page-result__stat-value">{stats.total}</span>
          </div>
          <div className="page-result__stat">
            <span className="page-result__stat-label">Выполнено:</span>
            <span className="page-result__stat-value">{stats.answered}</span>
          </div>
          <div className="page-result__stat">
            <span className="page-result__stat-label">Правильно:</span>
            <span className="page-result__stat-value">{stats.correct}</span>
          </div>
          <div className="page-result__stat">
            <span className="page-result__stat-label">Результат:</span>
            <span className="page-result__stat-value">{Math.round(stats.percent)}%</span>
          </div>
          <div className="page-result__stat">
            <span className="page-result__stat-label">Ваше время:</span>
            <span className="page-result__stat-value">
              {isTimeExpired ? '3:00' : formatTime(spentTime)}
            </span>
          </div>
        </div>
        
        {text && (
          <div className="page-result__text">
            <h2 className="page-result__subtitle">Ваш результат:</h2>
            <ResultText text={text} results={results} dictationId={dictationId} />
          </div>
        )}
        
        {!text && (
          <div className="page-result__loading">
            <p>Загрузка результатов...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageResult;
