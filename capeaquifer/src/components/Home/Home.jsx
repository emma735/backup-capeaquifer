import Companies from '../Companies/Companies.jsx'
import Process from '../Process/Process.jsx'
import Reviews from '../Reviews/Reviews.jsx'
// import About from '../About/About.jsx'
import Contactform from "../Contactform/Contactform";
import Slider from '../Slider/Slider.jsx'
// import Accordion from '../Accordion/Accordion.jsx'
import Promotion from '../Promotion/Promotion.jsx'
import Hero from '../Hero/Hero.jsx'

const Home = () => {
    return (    
        <>
        <div>
       <Hero/>
        </div>
        {/* <About/> */}
        <Process/>
        <Promotion/>
        <Slider/>
        <Reviews/>
        {/* <Accordion/> */}
        <Companies/>
        <Contactform/>
        </>
     );
}
 
export default Home;