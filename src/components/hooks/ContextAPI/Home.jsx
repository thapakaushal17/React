import { useBiocontext } from ".";

export const Home = () =>{

    const {myName, myAge} = useBiocontext();

    return <h1>Hello Context API. My name is {myName} and I'm {myAge} years old.</h1>
}