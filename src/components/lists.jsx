export const SeriesCard = ({data}) => {
  // console.log(props);
  const { id, img_url, name, rating, description, cast, genre, watch_url } = data;
  const ratingClass = rating >= 8.5 ? "super-hit" : "average";
    return(
        <li className="card">
          <div>
            <img className="card-img" src={img_url} alt={name} width="40%" height="40%"></img>
          </div>
          <div className="card-box">
            <h2 className="card-name">{name}</h2>
            <h3 className="card-rating">Rating: <span className={`rating rating-star ${ratingClass}`}> {rating} </span></h3>
            <p className="card-details">Description: {description}</p>
            <p className="card-details">Genre: {genre}</p>
            <p className="card-details">Cast: {cast}</p>
            <a href= {watch_url} target="_blank">
              <button className={`rating card-btn ${ratingClass}`} >Watch Now</button>
            </a>
          </div>
      </li>
      );
};