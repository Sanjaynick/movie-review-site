import { useState } from "react";
import { auth, db } from "../firebase";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";

function StarRating({ rating, setRating }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={index}
            onClick={() => setRating(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard({ review, fetchReviews, movieId }) {
  const user = auth.currentUser;
  const [isEditing, setIsEditing] = useState(false);
  const [newReview, setNewReview] = useState(review.review);
  const [newRating, setNewRating] = useState(review.rating);

  const handleUpdate = async () => {
    await updateDoc(doc(db, "reviews", review.id), {
      review: newReview,
      rating: newRating,
      updatedAt: new Date(),
    });
    setIsEditing(false);
    fetchReviews(movieId);
  };

  const handleDelete = async () => {
    await deleteDoc(doc(db, "reviews", review.id));
    fetchReviews(movieId);
  };

  return (
    <div >
      {isEditing ? (
        <>
          <textarea
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
          />
          <div className="mt-2">
            <StarRating rating={newRating} setRating={setNewRating} />
          </div>
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p>{review.review}</p>
          <div >
            {[...Array(5)].map((_, i) => <span key={i}>{i < review.rating ? "★" : "☆"}</span>)}
          </div>

          {user?.uid === review.userId && (
            <div className="mt-2">
              <button onClick={() => setIsEditing(true)} >Edit</button>
              <button onClick={handleDelete} >Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
