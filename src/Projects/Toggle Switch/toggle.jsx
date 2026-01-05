import { useState } from "react";

export const Toggle= () =>{
    const [on, setOn] = useState(false);
    const SwitchOn = () => {
        setOn(!on);
    };
    const toggleBGColor = { backgroundColor: on ? "#4caf50" : "#f44336"};
    return(
        <>
            <div className="toggle-switch" style={toggleBGColor} onClick={SwitchOn}>
                <div className={`switch ${on ? "on" : "off"}`}>
                    <span className="switch-state">{on ? "on" : "off"}</span>
                </div>
            </div>
        </>
    );
};