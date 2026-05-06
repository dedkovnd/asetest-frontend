import './TextDictation.scss';

const TextDictation = ({ text }) => {
  return (
    <div className="text-dictation">
      <div className="text-dictation__content">
        <p className="text-dictation__text">
          {text}
        </p>
      </div>
    </div>
  );
};

export default TextDictation;
