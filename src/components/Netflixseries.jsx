import SeriesData from "../api/netflix.json";
import {SeriesCard} from "./lists.jsx";

const NetflixSeries = () =>{
    return(
      <ul className="grid grid-three-cols">
      {
        SeriesData.map((curElem) => (
          <SeriesCard key={curElem.id} data= {curElem} />
        ))}
      </ul>
    ); 
  };

  export default NetflixSeries;