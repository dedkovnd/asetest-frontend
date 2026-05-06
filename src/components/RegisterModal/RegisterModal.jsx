import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerUser, setAnonymous } from '../../store/userSlice';
import './RegisterModal.scss';

const RegisterModal = ({ isOpen, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!login.trim()) {
      newErrors.login = 'Логин обязателен для заполнения';
    } else if (login.trim().length < 3) {
      newErrors.login = 'Логин должен содержать не менее 3 символов';
    }
    
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Введите корректный email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (validateForm()) {
      dispatch(registerUser({ login: login.trim(), email: email.trim() || null }));
      onSuccess();
      onClose();
    }
  };

  const handleAnonymous = () => {
    dispatch(setAnonymous());
    onSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="register-modal-overlay">
      <div className="register-modal">
        <div className="register-modal__header">
          <h2>Пройдите регистрацию</h2>
          <button className="register-modal__close" onClick={handleAnonymous}>
            ×
          </button>
        </div>
        
        <div className="register-modal__body">
          <div className="register-modal__field">
            <label htmlFor="login">Логин *</label>
            <input
              id="login"
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Введите логин (мин. 3 символа)"
              className={errors.login ? 'error' : ''}
            />
            {errors.login && <span className="register-modal__error">{errors.login}</span>}
          </div>
          
          <div className="register-modal__field">
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.ru (необязательно)"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="register-modal__error">{errors.email}</span>}
          </div>
        </div>
        
        <div className="register-modal__footer">
          <button className="register-modal__btn register-modal__btn--primary" onClick={handleRegister}>
            Зарегистрироваться
          </button>
          <button className="register-modal__btn register-modal__btn--secondary" onClick={handleAnonymous}>
            Остаться анонимом
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
