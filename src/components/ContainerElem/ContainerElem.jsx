import { useNavigate } from 'react-router-dom';
import './ContainerElem.scss';

const ContainerElem = ({ id, text }) => {
  const navigate = useNavigate();
  const MAX_CHARS = 80;
  
  const truncateText = (str, maxLength) => {
    if (str.length <= maxLength) {
      return str;
    }
    return str.slice(0, maxLength) + '...';
  };

  const displayText = truncateText(text, MAX_CHARS);

  const handleStartDictation = () => {
    navigate(`/dictation/${id}`, { state: { id, text } });
  };

  return (
    <div className="item">
      <div className="item__content">
        <div className="item__id">#{id}</div>
        <div className="item__text">
          {displayText}
        </div>
      </div>
      <button className="item__button" onClick={handleStartDictation}>
        Начать диктант
      </button>
    </div>
  );
};

export default ContainerElem;
