import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import moviesData from "../data/moviesData.js";
import ReviewForm from "./ReviewForm";
import "./Pages.css";

export default function MovieDetails() {
  const { id } = useParams();
  const movieId = parseInt(id, 10);
  const movie = moviesData.find((m) => m.id === movieId);

  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const q = query(
        collection(db, "reviews"),
        where("movieId", "==", movieId),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      const fetchedReviews = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(fetchedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="movie-detail-container">
    {movie.trailer ? (
        <div className="movie-trailer">
    <iframe
      width="100%"
      height="400"
      src={movie.trailer}
      title={movie.title}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
      ) : (
        <img src={movie.img} alt={movie.title} className="movie-image" />
      )}
      <h1>{movie.title}</h1>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Director:</strong> {movie.director}</p>

      <h2>Reviews</h2>
      <ReviewForm movieId={movieId} fetchReviews={fetchReviews} />

      {reviews.length > 0 ? (
        reviews.map((r) => (
          <div className="review-card" key={r.id}>
            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= r.rating ? "filled" : ""}>★</span>
              ))}
            </div>
            <p>{r.text}</p>
            <small>By: {r.user}</small>
          </div>
        ))
      ) : (
        <p className="no-reviews">No reviews yet. Be the first to add one!</p>
      )}
    </div>
  );
}
