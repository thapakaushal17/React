import { use, useState } from "react";
import "./index.css";

export const ContactForm = () =>{
//    const [username, setUsername] = useState("");
//    const [email, setEmail] = useState("");
//    const [message, setMessage] = useState("");

    const [contact, setContact] = useState({
        username: "",
        email: "",
        message: ""
    });

    const handleInputChange = (e) =>{
        const {name, value} = e.target;
        setContact((prev) =>({
            ...prev, 
            [name]: value,
        }))
    };

   const handleFormSubmit = (e) =>{
    e.preventDefault();

    // const contactData = {
    //     username,
    //     email,
    //     message
    // }
    setContact({ username: "", email: "", message: "" });
    console.log(contact);
   };
 
    return(
        <div className="containers">
            <div className="card">
                <h1>Login Form</h1>
                <form onSubmit={handleFormSubmit}>
                    <label htmlFor="username">Username</label>
                    <input type="text" name="username" required autoComplete="off" value={contact.username} 
                    //onChange={(e) =>setUsername(e.target.value)}
                    onChange={handleInputChange}
                    ></input>

                    <label htmlFor="email">email</label>
                    <input type="email" name="email" required autoComplete="off" value={contact.email}
                    //onChange={(e) => setEmail(e.target.value)}
                    onChange={handleInputChange}
                    ></input>

                    <label htmlFor="message">Message</label>
                    <input type="message" name="message" required autoComplete="off" value={contact.message} 
                    //onChange={(e) => setMessage(e.target.value)}
                    onChange={handleInputChange}    
                    ></input>

                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
};