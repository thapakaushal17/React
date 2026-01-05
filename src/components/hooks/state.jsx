import { useState } from "react";

export const State = () =>{
    // let value = 0;
    // const handleButtonClick = (value) =>{
    //     value++;
    //     console.log(value);
    // };
    console.log("Parent Component Rendered");
    const [value, setValue] = useState(0);
    const handleButtonClick = () =>setValue(value + 1);
    const handleButtonClick2 = () =>setValue(value - 1);
    return(
        <>
        <div>
            <h1>{value}</h1>
            <button onClick={handleButtonClick}>Increament</button>
            <button onClick={handleButtonClick2}>Decreament</button>
        </div>
        <ChildComponent value={value}/>
        </>
    );
};

function ChildComponent({value}){
    console.log("Child Component Rendered");
    return(
        <div className="main--div">
            <h2>ChildComponent - {value}</h2>
        </div>
    );
};
export default State;