import "./RecentlyViewedBooks.css";
export default function RecentlyViewedBooks({ books }) {

  return (
    <div className="recently-viewed">
      <h3>Recently Viewed Books</h3>
      <div className="mini-book-list">
        {books.map((book) => (
          <div key={book.key} className="recently-viewed-book">
    
            <img
              src={`https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`}
              alt={book.title}
            />
            <div className="recently-viewed-book-details-info">
              <div className="recently-viewed-info-group">
                <p className="recently-viewed-info-value title" title={book?.title}>
                  {book?.title || "Untitled"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
