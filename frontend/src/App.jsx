import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GamePlay from './pages/GamePlay';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-detective-800 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold font-detective flex items-center gap-2">
              🕵️ DSA Detective
              <span className="text-sm font-normal bg-detective-600 px-2 py-1 rounded">
                Solve Mysteries with Code
              </span>
            </h1>
          </div>
        </header>


        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:id" element={<GamePlay />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p>© 2024 DSA Detective. Crack the code, solve the mystery! 🧩</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;