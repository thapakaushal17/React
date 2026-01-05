import {Counter} from "./components/hooks/useState/index";
 export const App = () =>{
  return(
    <section className="container"> 
    {/* <h1 className="card-heading">List of Best Nextflix Series</h1> */}
    {/* <NetflixSeries /> */}
    {/* <State />
    <SiblingComponent /> */}
    {/* <Toggle /> */}
    {/* <Todo /> */}
    {/* <ShortCircuitExample /> */}
    <Counter />
    </section>
    );
};
// function SiblingComponent(){
//     console.log("Sibling Component Rendered");
//     return(
//         <div className="main--div">
//             <h2>SiblingComponent</h2>
//         </div>
//     );
// };
export default App;