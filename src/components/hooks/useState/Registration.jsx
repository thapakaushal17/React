import { useState } from 'react';
import './index.css';

export const Registration = () =>{
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");


    const handleInputChange = (e) =>{
        const {name, value} = e.target;

        switch(name){
            case "firstName":
                setFirstName(value);
                break;

            case "lastName":
                setLastName(value);
                break;
            
            case "phone":
                setPhone(value);
                break;

            case "password":
                setPassword(value);
                break;
            
            case "email":
                setEmail(value);
                break;
        }
    };

    const handleFormSubmit = (event) =>{
        event.preventDefault();
        const formData = {
            firstName,
            lastName,
            email,
            phone,
            password,
        };
        console.log(formData);
    };
    return(
        <>
            <form onSubmit={handleFormSubmit}>
                <div className="container">
                    <h1>Sign Up</h1>
                    <p>Please Fill in this form to ccreate an account.</p>

                    <label htmlFor='firstName'>
                        <b>First Name</b>
                    </label>
                    <input type="text" placeholder="Enter First Name" name="firstName" required value={firstName}
                    onChange={handleInputChange}></input>

                    <label htmlFor='lastName'>
                        <b>Last Name</b>
                    </label>
                    <input type="text" placeholder="Enter Last Name" name="lastName" required value={lastName} onChange={handleInputChange}></input>

                    <label htmlFor='email'>
                        <b>Email</b>
                    </label>
                    <input type="text" placeholder="Enter Email" name="email" required value={email} onChange={handleInputChange}></input>

                    <label htmlFor='password'>
                        <b>Password</b>
                    </label>
                    <input type="password" placeholder="Enter password" name="password" required value={password} onChange={handleInputChange}></input>

                    <label htmlFor='phone'>
                        <b>Phone</b>
                    </label>
                    <input type="phone" placeholder="Enter phone" name="phone" required value={phone} onChange={handleInputChange}></input>

                    <p>
                        By creating an account you agree to our
                        <a href="#" style={{ color: "dodgerblue" }}>
                        Terms & Privacy
                        </a>
                    </p>

                    <div className="clearfix">
                        <button type="submit" className="btn">
                        Sign Up
                        </button>
                    </div>
                </div>
            </form>

            <section
                className="summary"
                style={{ textAlign: "center", marginTop: "30px" }}
            >
                <p>
                Hello, my name is
                <span>
                    {firstName} {lastName}
                </span>
                . My email address is <span>{email}</span> and my phone number is
                <span>{phone}</span>.
                </p>
            </section>
        </>
    )
}