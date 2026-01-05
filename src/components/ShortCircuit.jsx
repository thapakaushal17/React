import { useState } from "react";
import "./EV.css";

export const ShortCircuitExample = () =>{
    const [isLoggedIn, SetIsLoggedIn] = useState(true);
    const[user, setUser] = useState("");
    return(
        <section className="container short-container">
            <h1>Welcome to the ShortCircuit Evaluation</h1>
            {isLoggedIn && <p>You are logged in!</p>}
            {user ? `Hello ${user}` : "Please Log in"}
            <div className="grid-three-cols">
                <button onClick={()=> SetIsLoggedIn(!isLoggedIn)}>Toggle Login State</button>
                <button onClick={() => setUser("KT")}>Set User</button>
                <button onClick={()=> setUser("")}>Clear User</button>
            </div>
        </section>
    );
};
