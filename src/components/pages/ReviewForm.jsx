import { useState } from "react";
import { db, auth } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./Pages.css";

export default function ReviewForm({ movieId, fetchReviews }) {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0); 
  const [hover, setHover] = useState(0);   

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!review.trim() || rating === 0) {
      alert("Please write a review and select a rating.");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        movieId,
        text: review,
        rating,    
        user: auth.currentUser.email,
        createdAt: serverTimestamp(),
      });
      setReview(""); 
      setRating(0);  
      fetchReviews(); 
    } catch (error) {
      console.error("Error adding review:", error);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <textarea
        placeholder="Write a review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
        required
      />

      {/* Star Rating */}
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= (hover || rating) ? "filled" : ""}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        ))}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
