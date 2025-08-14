import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import Button from "@components/Button";
import BookItem from "@components/BookItem";
import RecentlyViewedBooks from "@components/RecentlyViewedBooks";
import BackToTopButton from "@components/BackToTopButton";
import { SEARCH_MESSAGES_CONSTANTS } from "@constants/messages";

export default function LandingPage({
  bookList,
  isLoading,
  inputValue,
  errorHttpResponseData,
  onHandleSubmitSearch,
}) {
  const [previouslyVisitedBooks, setPrevioslyViewedBookList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("previouslyViewedBooks"));
    } catch (error) {
      console.error('Error while reading from the storage', error)
      return [];
    }
  });
  const inputRef = useRef();
  const navigate = useNavigate();

  const booksWithCover = bookList.filter((item) => item.cover_i !== undefined);

  const handleBookSelect = useCallback(
    function handleBookSelect(selectedBookDetails) {
      const previouslyViewdBooksUpdatedState = [
        selectedBookDetails,
        ...(previouslyVisitedBooks?.filter(
          (book) => book.key !== selectedBookDetails.key
        ) ?? []),
      ];
      setPrevioslyViewedBookList(previouslyViewdBooksUpdatedState);

      localStorage.setItem(
        "previouslyViewedBooks",
        JSON.stringify(previouslyViewdBooksUpdatedState)
      );

      navigate(`/book/${selectedBookDetails.key.split("/").pop()}`, {
        state: {
          id: selectedBookDetails.key.split("/").pop(),
          author:
            selectedBookDetails.author_name !== undefined
              ? selectedBookDetails.author_name[0]
              : null,
          coverId: selectedBookDetails?.cover_i,
          publishedYear: selectedBookDetails?.first_publish_year,
        },
      });
    },
    [previouslyVisitedBooks, navigate]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onHandleSubmitSearch(inputRef.current.value);
  };
  return (
    <section className="book-explorer">
      <header className="book-explorer-header">
        <h1 className="book-explorer-title">Internet Archive Book Explorer</h1>
        <form onSubmit={(e) => handleSubmit(e)} className="search-form">
          <div className="search-input-group">
            <input
              type="text"
              ref={inputRef}
              defaultValue={inputValue}
              placeholder={SEARCH_MESSAGES_CONSTANTS.PLACEHOLDER}
              className="search-field"
            />
            <Button
              type="submit"
              activeCssClass="search-button"
              svgMode="search"
            >
              Search
            </Button>
          </div>
        </form>
      </header>

      <main className="book-gallery">
        {previouslyVisitedBooks?.length > 0 && (
          <RecentlyViewedBooks books={previouslyVisitedBooks} />
        )}
        {inputValue?.length > 0 &&
          booksWithCover.length === 0 &&
          !isLoading && (
            <div className="empty-landing-page">
              <h2 className="empty-state-message">
                {SEARCH_MESSAGES_CONSTANTS.EMPTY_SEARCH}
              </h2>
            </div>
          )}
        {bookList.length === 0 && !isLoading && inputValue === undefined && (
          <div className="empty-landing-page">
            <h2 className="empty-state-message">
              {SEARCH_MESSAGES_CONSTANTS.DEFAULT}
            </h2>
          </div>
        )}

        {inputValue?.length === 0 && errorHttpResponseData.status === 500 && (
          <div className="empty-landing-page">
            <h2 className="empty-state-message">
              {SEARCH_MESSAGES_CONSTANTS.INSTRUCTIONAL}
            </h2>
          </div>
        )}

        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>{SEARCH_MESSAGES_CONSTANTS.FRIENDLY}</p>
          </div>
        ) : (
          <div className="book-grid">
            {bookList.map(
              (book) =>
                book.key &&
                book.cover_i !== undefined && (
                  <BookItem
                    key={book.key}
                    book={book}
                    onHandleBookSelection={handleBookSelect}
                  />
                )
            )}
          </div>
        )}
        {!isLoading && booksWithCover.length > 0 && (
          <BackToTopButton></BackToTopButton>
        )}
      </main>
    </section>
  );
}
