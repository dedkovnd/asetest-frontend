import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DictationContainer from '../DictationContainer/DictationContainer';
import './PageDictation.scss';

const PageDictation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id, text } = location.state || {};

  const handleBack = () => {
    navigate('/');
  };

  if (!id || !text) {
    return (
      <div className="page-dictation">
        <div className="page-dictation__error">
          <h2>Ошибка!</h2>
          <p>Текст не найден</p>
          <button onClick={handleBack} className="page-dictation__back-btn">
            Вернуться назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-dictation">
      <div className="page-dictation__container">
        <button onClick={handleBack} className="page-dictation__back-btn">
          ← Назад
        </button>
        <h1 className="page-dictation__title">Диктант #{id}</h1>
        <DictationContainer dictationId={id} text={text} />
      </div>
    </div>
  );
};

export default PageDictation;
