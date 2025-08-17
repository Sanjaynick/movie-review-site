import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import moviesData from "../data/moviesData.js";
import "./pages.css";

export default function Movies() {
  const [movieRatings, setMovieRatings] = useState({});
  const [movieReviewsCount, setMovieReviewsCount] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  // Real-time listener for reviews
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "reviews"), (snapshot) => {
      const reviews = snapshot.docs.map((doc) => doc.data());

      const ratings = {};
      const counts = {};
      moviesData.forEach((movie) => {
        const movieReviews = reviews.filter((r) => r.movieId === movie.id);

        const avg =
          movieReviews.length > 0
            ? movieReviews.reduce((sum, r) => sum + (r.rating || 0), 0) / movieReviews.length
            : 0;

        ratings[movie.id] = avg;
        counts[movie.id] = movieReviews.length;
      });

      setMovieRatings(ratings);
      setMovieReviewsCount(counts);
    });

    return () => unsubscribe();
  }, []);

  // Filter movies based on search input
  const filteredMovies = moviesData.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="movies-page">
      <h1>Movies</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search Movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="movie-container">
        {filteredMovies.map((m) => (
          <Link to={`/movies/${m.id}`} className="movie-link" key={m.id}>
            <div className="movie-card">
              <img src={m.img} alt={m.title} className="movie-card-image" />
              <h3>{m.title} ({m.year})</h3>
              <p className="director">Director: {m.director}</p>

              <div className="average-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={star <= Math.round(movieRatings[m.id] || 0) ? "filled" : ""}
                  >
                    ★
                  </span>
                ))}
                <span className="rating-number">
                  ({movieRatings[m.id] ? movieRatings[m.id].toFixed(1) : 0})
                </span>
              </div>

              <p className="review-count">
                {movieReviewsCount[m.id] || 0} review
                {movieReviewsCount[m.id] === 1 ? "" : "s"}
              </p>
            </div>
          </Link>
        ))}
        {filteredMovies.length === 0 && <p>No movies found.</p>}
      </div>
    </div>
  );
}
