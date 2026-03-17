import { useEffect, useState } from "react";
import "./index.css";

export const ReactUseEffect = () =>{
    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log(count);
    },[count]);

    return(
        <div className="container effect-container">
            <h1>Hello, ReactUseEffect</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increament</button>
        </div>
    )
};

export const ReactUseEffectDate = () =>{

    const [date, setDate] = useState(0);

    useEffect(()=>{
        setInterval(() => {
            const updatedDate = new Date();
            setDate(updatedDate.toLocaleTimeString());
        }, 1000);
    },[date]);

    return(
        <div className="container effect-caontainer">
            <h1>Date: {date}</h1>
        </div>
    )
}