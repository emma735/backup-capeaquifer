import { useState, useEffect } from 'react'
import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
// import Companies from './components/Companies/Companies'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import Footer from './components/Footer/Footer'
import Contact from './components/Contact/Contact'
import Services from './components/Services/Services'
import Commercial from './components/Services/Commercial'
import Domestic from './components/Services/Domestic'
import ServiceDetail from './components/Services/ServiceDetail'

import Gallery from './components/Gallery/Gallery'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Router>
        <Header /> {/* Always visible */}
{/* <Home/> */}

{/* <Services/>
<Contact/> */}
         <Routes> 
          <Route path="/" element={<Home />} />
          {/* <Route path="/companies" element={<Companies />} /> */}
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
   <Route path="/services/commercial" element={<Commercial />} />
  <Route path="/services/domestic" element={<Domestic />} />
  <Route path="/services/commercial/:id" element={<ServiceDetail type="commercial" />} />
  <Route path="/services/domestic/:id" element={<ServiceDetail type="domestic" />} />

        </Routes> 

        <Footer /> {/* Always visible */}
      </Router>
    </div>
  )
}


export default App;
