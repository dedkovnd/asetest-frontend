import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { saveAnswer } from '../../store/dictationSlice';
import './QuestionTooltip.scss';

const QuestionTooltip = ({ question, dictationId }) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);
  const dispatch = useDispatch();
  
  // Получаем сохранённый ответ из Redux
  const savedAnswer = useSelector(
    (state) => state.dictation.results[dictationId]?.[question.id]
  );
  
  const isAnswered = savedAnswer !== undefined;
  const selectedAnswer = savedAnswer?.userAnswer || null;

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 200);
  };

  const handleAnswer = (answer) => {
    const isCorrect = answer === question.correctAnswer;
    dispatch(saveAnswer({
      dictationId,
      questionId: question.id,
      userAnswer: answer,
      isCorrect,
    }));
    setIsVisible(false);
  };

  return (
    <div 
      className="question-tooltip"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`question-tooltip__trigger ${isAnswered ? 'answered' : ''}`}>
        {isAnswered ? selectedAnswer : '?'}
      </div>
      
      {isVisible && !isAnswered && (
        <div className="question-tooltip__content">
          <div className="question-tooltip__title">Выберите правильную букву:</div>
          <div className="question-tooltip__options">
            <button 
              className="question-tooltip__option"
              onClick={() => handleAnswer(question.correctAnswer)}
            >
              {question.correctAnswer}
            </button>
            <button 
              className="question-tooltip__option"
              onClick={() => handleAnswer(question.wrongAnswer)}
            >
              {question.wrongAnswer}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionTooltip;
