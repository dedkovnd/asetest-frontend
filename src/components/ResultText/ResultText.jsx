import parseText from '../../utils/parseText';
import './ResultText.scss';

const ResultText = ({ text, results }) => {
  const parsed = parseText(text);

  return (
    <div className="result-text">
      <div className="result-text__content">
        {parsed.map((part, index) => {
          if (part.type === 'text') {
            return <span key={index} className="result-text__text">{part.content}</span>;
          } else {
            const result = results[part.id];
            const userAnswer = result?.userAnswer;
            const isCorrect = result?.isCorrect;
            
            return (
              <span 
                key={index}
                className={`result-text__answer ${
                  userAnswer 
                    ? isCorrect 
                      ? 'result-text__answer--correct' 
                      : 'result-text__answer--wrong'
                    : 'result-text__answer--unanswered'
                }`}
              >
                {userAnswer || '?'}
                <span className="result-text__tooltip">
                  Правильно: {part.correctAnswer}
                </span>
              </span>
            );
          }
        })}
      </div>
    </div>
  );
};

export default ResultText;
