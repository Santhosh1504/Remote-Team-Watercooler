import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Contact from './pages/Contact';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import VideoRoom from './pages/VideoRoom'; // <--- IDHU KANDIPPA IRUKKANUM

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="bg-[#0f172a] h-screen text-white flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400 font-medium">Loading Watercooler...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col w-full overflow-x-hidden font-sans">
        <header className="w-full bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto">
            <Navbar />
          </div>
        </header>
        
        <main className="flex-grow flex flex-col items-center justify-center w-full">
          <div className="w-full max-w-7xl mx-auto px-6 py-10 md:py-16">
            <Routes>
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />
              <Route path="/register" element={!user ? <Register /> : <Navigate to="/home" />} />
              <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
              <Route path="/video" element={user ? <VideoRoom /> : <Navigate to="/login" />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        </main>

        <footer className="w-full bg-[#0f172a] border-t border-slate-800 mt-auto">
          <div className="max-w-7xl mx-auto">
            <Footer />
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;