import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Donate from './pages/Donate'
import Tracking from './pages/Tracking'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<AboutUs />} />
          <Route path="/donar" element={<Donate />} />
          <Route path="/seguimiento" element={<Tracking />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
