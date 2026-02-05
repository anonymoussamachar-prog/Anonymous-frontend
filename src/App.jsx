import { Routes, Route } from 'react-router-dom'


import './App.css'
import Navbar from './components/Navbar/Navbar'
import NewsHomePage from './components/NewsHomePage'
import Footer from './components/Footer'
import Tech from './components/Tech'
import EntertainmentNewsPage from './components/EntertainmentNewsPage'
import BusinessNewsPage from './components/BusinessNewsPage'
import LifestyleNewsPage from './components/LifestyleNewsPage'
import SportsNewsPage from './components/SportsNewsPage'
import SearchResult from './components/SearchResult'

function App() {
  return (
    <div className="min-h-screen bg-[#fffdfa] font-sans">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* This renders your news page at the base URL */}
          <Route path="/" element={<NewsHomePage />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/entertainment" element={<EntertainmentNewsPage />} />
          <Route path="/business" element={<BusinessNewsPage />} />
          <Route path="/lifestyle" element={<LifestyleNewsPage />} />
          <Route path="/sports" element={<SportsNewsPage />} />
          <Route path="/search" element={<SearchResult />} />
          
          
          {/* You can add more routes here later */}
          {/* <Route path="/new" element={<NewSection />} /> */}
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App