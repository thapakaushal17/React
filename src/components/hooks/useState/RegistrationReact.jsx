import { useState } from 'react';
import './index.css';

export const RegistrationFormReact = () =>{
    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
    });


    const handleInputChange = (e) =>{
        const {name, value} = e.target;

        setUser((prev) => ({...prev, [name]: value}));
    };

    const handleFormSubmit = (event) =>{
        event.preventDefault();
        console.log(user);
    };
    return(
        <>
            <section
                className="summary"
                style={{ textAlign: "center", marginTop: "30px" }}
            >
                <p>
                Hello, my name is
                <span>
                    {user.firstName} {user.lastName}
                </span>
                . My email address is <span>{user.email}</span> and my phone number is
                <span>{user.phone}</span>.
                </p>
            </section>
            <form onSubmit={handleFormSubmit}>
                <div className="containers">
                    <h1>Sign Up</h1>
                    <p>Please Fill in this form to ccreate an account.</p>

                    <label htmlFor='firstName'>
                        <b>First Name</b>
                    </label>
                    <input type="text" placeholder="Enter First Name" name="firstName" required value={user.firstName}
                    onChange={handleInputChange}></input>

                    <label htmlFor='lastName'>
                        <b>Last Name</b>
                    </label>
                    <input type="text" placeholder="Enter Last Name" name="lastName" required value={user.lastName} onChange={handleInputChange}></input>

                    <label htmlFor='email'>
                        <b>Email</b>
                    </label>
                    <input type="text" placeholder="Enter Email" name="email" required value={user.email} onChange={handleInputChange}></input>

                    <label htmlFor='password'>
                        <b>Password</b>
                    </label>
                    <input type="password" placeholder="Enter password" name="password" required value={user.password} onChange={handleInputChange}></input>

                    <label htmlFor='phone'>
                        <b>Phone</b>
                    </label>
                    <input type="phone" placeholder="Enter phone" name="phone" required value={user.phone} onChange={handleInputChange}></input>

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
        </>
    )
}