import { useState } from "react"

export const Counter = () =>{
    const [count, setCount] = useState(0);
    const [value, setValue] = useState(0);
    const handleIncrement = () =>{setCount(count + value)};
    const handleDecrement = () =>{setCount(count - value)};
    const clearAll = () =>{setCount(0)};
    return(
        <div>
            <h1>useState Hook!</h1>
            <br/>
            <p>Count: {count}</p>
            <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))}></input>
            <br />
            <button className="state-button" onClick={handleIncrement} disabled={count >= 100}>Increment</button>
            <button className="state-button" onClick={handleDecrement} disabled={count <= 0}>Decrement</button>
            <button onClick={clearAll}>Clear</button>
        </div>
    )
}