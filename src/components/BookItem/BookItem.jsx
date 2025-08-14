import { memo } from "react";
import './BookItem.css'
import Button from "@components/Button";

const BookItem = memo(function BookItem({ book, onHandleBookSelection }) {

  return (
    <article className="card-book">
      <div className="card-image">
        <img
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
          alt={`${book.title} cover`}
          className="book-cover"
          loading="lazy"
        />
        <div className="card-overlay">
          <Button
            activeCssClass="card-details-button"
            svgMode="empty"
            onHandleButtonEvent={() => onHandleBookSelection(book)}
          >
            View Details
          </Button>
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-content-title">{book.title}</h3>
        {book.author_name && (
          <p className="card-content-author">{book.author_name.join(", ")}</p>
        )}
      </div>
    </article>
  );
});

export default BookItem;
