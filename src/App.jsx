import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage/ProjectsPage.jsx';
import SystemLogPage from './pages/SystemLogPage/SystemLogPage.jsx';
import Header from './components/Header/Header.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';

// Home Projects Systems Log

function App() {
  return (
    <Router>
      <Header />
      <div className='pageContent'>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="systemlog" element={<SystemLogPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
