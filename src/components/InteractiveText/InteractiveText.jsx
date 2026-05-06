import { useState } from 'react';
import QuestionTooltip from '../QuestionTooltip/QuestionTooltip';
import parseText from '../../utils/parseText';
import './InteractiveText.scss';

const InteractiveText = ({ text, dictationId }) => {
  const parsed = parseText(text);

  return (
    <div className="interactive-text">
      <div className="interactive-text__content">
        {parsed.map((part, index) => {
          if (part.type === 'text') {
            return <span key={index} className="interactive-text__text">{part.content}</span>;
          } else {
            return (
              <QuestionTooltip
                key={index}
                question={part}
                dictationId={dictationId}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

export default InteractiveText;
