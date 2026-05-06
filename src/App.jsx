import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Container from './components/Container/Container';
import ContainerElem from './components/ContainerElem/ContainerElem';
import PageDictation from './components/PageDictation/PageDictation';
import PageResult from './components/PageResult/PageResult';
import data from './mock/data';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={
              <div className="app__container">
                <h1 className="app__title">Диктанты</h1>
                <Container>
                  {data.map(item => (
                    <ContainerElem key={item.id} id={item.id} text={item.text} />
                  ))}
                </Container>
              </div>
            } />
            <Route path="/dictation/:id" element={<PageDictation />} />
            <Route path="/result/:id" element={<PageResult />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
};

export default App;
