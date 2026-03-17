import { createContext, useContext } from "react";

// 1st Step
export const BioContext = createContext();

// 2nd step
export const BioProvider = ({children}) =>{

    const myName = "KT";
    const nmyAge = 24;
    console.log(children);

    return <BioContext.Provider value={{myName , myAge}}>
        {children}
    </BioContext.Provider>;
};

// custom hooks

export const useBiocontext = () =>{
    const context = useContext(BioContext);
    return context;
};