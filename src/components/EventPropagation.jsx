import './EV.css';

export const EventPropagation = () =>{
    const handleGrandParent = (event) =>{
        console.log(event);
        console.log("GrandParent Click");
    };
    const handleParentClick = (event) =>{
        console.log(event);
        console.log("Parent Click");
    };
    const handleChildClick = (event) =>{
        console.log(event);
        console.log("Child Click");
    };
    return(
        <section className="main-div">
            <div className="g-div" onClick={handleGrandParent}>
                <div className="p-div" onClick={handleParentClick}>
                    <button className="c-div" onClick={handleChildClick}>
                        Child Div
                    </button>
                </div>
            </div>
        </section>
    );
};