import { useMovieContext } from "../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";
import "../css/Favorite.css";

function Favorite() {
  const { favorites } = useMovieContext();

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Add some movies to your favorite list and they will appear here!</p>
    </div>
  );
}

export default Favorite;


