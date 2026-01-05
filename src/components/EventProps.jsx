export const EventProps = () =>{
    const handleHover = () =>{
        alert('Hey EventProps');
    };

    return(
        <>
            <welcomeUser onClick={() => HandleWelcomeUser("Kaushal")} onMouseEnter={handleHover} />
        </>
    );
};

const welcomeUser = (props) =>{
    const {onClick, onMouseEnter} = props;
    const handleGreeting = () =>{
        console.log(`Hey user, Welcome`);
        onClick();
    };
    return(
        <>
            <button onClick={onClick}>Click</button>
            <button onMouseEnter={onMouseEnter}>Hover me</button>
            <button onClick={handleGreeting}>Greeting</button>
        </>
    );
};