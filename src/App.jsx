import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { CarProvider } from './context/CarContext'
import SmoothScroll from './components/SmoothScroll'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import BuyCars from './pages/BuyCars'
import SellCars from './pages/SellCars'
import RentCars from './pages/RentCars'
import CarDetail from './pages/CarDetail'
import PricePredictor from './pages/PricePredictor'
import './App.css'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CarProvider>
        <Router>
          <SmoothScroll>
            <div className="app-shell">
              <Header />
              <main className="app-main">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/buy" element={<BuyCars />} />
                  <Route path="/sell" element={<SellCars />} />
                  <Route path="/rent" element={<RentCars />} />
                  <Route path="/rentals" element={<Navigate to="/rent" replace />} />
                  <Route path="/car/:id" element={<CarDetail />} />
                  <Route path="/price-predictor" element={<PricePredictor />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </SmoothScroll>
        </Router>
      </CarProvider>
    </MotionConfig>
  )
}

export default App
