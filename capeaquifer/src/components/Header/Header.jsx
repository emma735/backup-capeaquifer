import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {

 
        const navigate = useNavigate()
        return (  
            <div>
            <header>
         {/* <p>Header</p> */}
        <span className="nav-link" onClick={() =>navigate("/")}>Home</span>
        <span className="nav-link" onClick={() =>navigate("/services")}>Services</span>
          <span className="navlink" onClick={() => navigate("/Gallery")}>Gallery</span>
          <span className="nav-link" onClick={() => navigate ("/contact")}>Contact</span>
            </header>
        </div>
     );
    }

 
export default Header;