export const EventHandling = () =>{
    const handleButtononClick = (event) =>{
        console.log(event);
        console.log(event.target);
        console.log(event.type);
        alert ("Hey I'm KT");
    };

    return(
        <>
            <button onClick={handleButtononClick}>Click Me</button>
            <br />
            <button onClick={() => handleButtononClick()}>Click Me 2</button>
        </>    
    );
};

