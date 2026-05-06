import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearDictationResults } from '../../store/dictationSlice';
import InteractiveText from '../InteractiveText/InteractiveText';
import RegisterModal from '../RegisterModal/RegisterModal';
import RegisterModalPortal from '../RegisterModal/RegisterModalPortal';
import './DictationContainer.scss';

const DictationContainer = ({ dictationId, text }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);
  const [showModal, setShowModal] = useState(false);
  
  const user = useSelector((state) => state.user);
  
  const startTimeRef = useRef(null);
  const timerRef = useRef(null);
  
  useEffect(() => {
    localStorage.setItem(`dictation_text_${dictationId}`, text);
  }, [dictationId, text]);
  
  useEffect(() => {
    dispatch(clearDictationResults({ dictationId }));
    localStorage.removeItem(`dictation_time_${dictationId}`);
  }, [dictationId, dispatch]);
  
  const finishDictation = useCallback((start, isTimeExpired = false) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    let spentTime;
    if (isTimeExpired) {
      spentTime = 180;
    } else if (start) {
      spentTime = Math.floor((Date.now() - start) / 1000);
    } else if (startTimeRef.current) {
      spentTime = Math.floor((Date.now() - startTimeRef.current) / 1000);
    } else {
      spentTime = 0;
    }
    
    localStorage.setItem(`dictation_time_${dictationId}`, spentTime);
    navigate(`/result/${dictationId}`);
  }, [dictationId, navigate]);
  
  const startTimer = useCallback(() => {
    const start = Date.now();
    startTimeRef.current = start;
    
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - start) / 1000);
      const remaining = Math.max(0, 180 - elapsed);
      
      setTimeLeft(remaining);
      
      if (remaining <= 0) {
        finishDictation(start, true);
      }
    }, 1000);
  }, [finishDictation]);
  
  const startDictation = useCallback(() => {
    setIsStarted(true);
    startTimer();
  }, [startTimer]);
  
  const handleStartClick = useCallback(() => {
    setShowModal(true);
  }, []);
  
  const handleModalClose = useCallback(() => {
    setShowModal(false);
  }, []);
  
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);
  
  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }, []);
  
  return (
    <>
      <RegisterModalPortal isOpen={showModal}>
        <RegisterModal 
          isOpen={showModal}
          onClose={handleModalClose}
          onSuccess={startDictation}
        />
      </RegisterModalPortal>
      
      <div className="dictation-container">
        <div className="dictation-container__header">
          <div className="dictation-container__timer">
            {isStarted ? `⏱️ ${formatTime(timeLeft)}` : '⏱️ 3:00'}
          </div>
          <button 
            className="dictation-container__button"
            onClick={!isStarted ? handleStartClick : () => finishDictation(startTimeRef.current)}
            disabled={isStarted && timeLeft <= 0}
          >
            {!isStarted ? 'Начать диктант' : 'Закончить диктант'}
          </button>
        </div>
        
        {isStarted && (
          <div className="dictation-container__content">
            <InteractiveText text={text} dictationId={dictationId} />
          </div>
        )}
        
        {!isStarted && (
          <div className="dictation-container__placeholder">
            <p>Нажмите "Начать диктант" чтобы приступить</p>
          </div>
        )}
      </div>
    </>
  );
};

export default DictationContainer;
