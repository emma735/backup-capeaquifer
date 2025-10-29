import React, {useState} from "react";
import { CgLaptop } from "react-icons/cg";


const Contactform = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        location: "", 
        message: "",
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    }

    const handleSubmit = async (e) => {
        e.preventDefault();


    try {
        const response = await fetch("http://localhost:5000/api/details/send", {
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify(formData),
        });
    const data = await response.json();

    if (data.success) {
        alert("Email sent successfully!");
        setFormData({name: "", email: "", location: "", message: "",})
    } else { 
        alert(data.message || "Something went wrong");
    }  
 } catch (error) {
        console.error("Error:", error);
        alert("Server error. Please try again later");
    }
     };

    return ( 
        <form onSubmit={handleSubmit} className="contact-form">
            
            <h1>Contact Us</h1>
            <label htmlFor="name">Name:</label>
            <input type="text"id="name"name="name"value={formData.name} onChange={handleChange} required
             />

            <label htmlFor="email">Email:</label>
            <input type="email"id="email"name="email"value={formData.email} onChange={handleChange} required />

            <label htmlFor="location">Location:</label>
            <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} required />
            
            <label htmlFor="message">Message:</label>
            <textarea name="message" id="message" value={formData.message} onChange={handleChange} required></textarea>

            <button type="submit">Send</button>
        </form>
     );
}
 
export default Contactform;