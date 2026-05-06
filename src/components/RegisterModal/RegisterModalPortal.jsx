import { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

const RegisterModalPortal = ({ children, isOpen }) => {
  const modalRootRef = useRef(null);

  useEffect(() => {
    if (!modalRootRef.current) {
      let modalRoot = document.getElementById('modal-root');
      if (!modalRoot) {
        modalRoot = document.createElement('div');
        modalRoot.id = 'modal-root';
        document.body.appendChild(modalRoot);
      }
      modalRootRef.current = modalRoot;
    }
  }, []);

  if (!isOpen || !modalRootRef.current) {
    return null;
  }

  return ReactDOM.createPortal(children, modalRootRef.current);
};

export default RegisterModalPortal;
