import './Container.scss';

const Container = ({ children }) => {
  return (
    <div className="container-grid">
      <div className="container-grid__wrapper">
        {children.map((child, index) => (
          <div key={index} className="container-grid__item">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Container;
