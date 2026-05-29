import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Timer from './pages/Timer';
import History from './pages/History';
import Dashboard from './pages/Dashboard';
import { GlobalStyle } from './styles/GlobalStyle';
import styled from 'styled-components';

const AppContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
`;

const MainContent = styled.main`
  padding: var(--spacing-xl) 0;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Router>
        <AppContainer>
          <Navbar />
          <MainContent>
            <Routes>
              <Route path="/" element={<Timer />} />
              <Route path="/history" element={<History />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </MainContent>
        </AppContainer>
      </Router>
    </>
  );
}

export default App;
