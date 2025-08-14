import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DetailsPage.css";
import axios from "axios";
import Button from "@components/Button";

export default function DetailsPage() {
  const [isSpinnerActive, setSpinnerStatus] = useState(false);
  const [bookDetailsData, setBookDetailsData] = useState();
  const { state } = useLocation();
  const navigate = useNavigate();

  const { id, coverId, publishedYear } = state;
  const authorName = state?.author;

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        setSpinnerStatus(true);
        const [workResponse, editionsResponse] = await Promise.all([
          axios.get(`https://openlibrary.org/works/${id}.json`),
          axios.get(`https://openlibrary.org/works/${id}/editions.json`),
        ]);

        if (workResponse.status === 200 && editionsResponse.status === 200) {
          const firstEdition = editionsResponse.data.entries?.[0] || {};
          setBookDetailsData({
            title: workResponse.data.title,
            authors: workResponse.data.authors?.map((a) => a.author.name),
            publisher: firstEdition.publishers?.[0] || firstEdition.publisher,
            isbn: firstEdition.isbn_13?.[0] || firstEdition.isbn_10?.[0],
            publishYear: firstEdition.publish_date,
            coverId: workResponse.data.covers?.[0] || coverId,
            description: workResponse.data.description,
            publishedYear: publishedYear
          });
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setSpinnerStatus(false);
      }
    };

    fetchBookDetails();
  }, [id]);

  {
    return isSpinnerActive ? (
      <div className="loading-state details">
        <div className="loading-spinner"></div>
        <p>Fetching Book Details...</p>
      </div>
    ) : (
      <section className="book-details-container">
        <header className="book-details-header">
          <Button
            svgMode="backArrow"
            activeCssClass="back-button"
            onHandleButtonEvent={() => navigate("/")}
          >
            Back to Landing page
          </Button>
          <h1 className="section-title">Book Details</h1>
        </header>

        <div className="book-details-content">
          <div className="book-cover-container">
            <img
              className="book-cover"
              src={`https://covers.openlibrary.org/b/id/${bookDetailsData?.coverId}-L.jpg`}
              alt={`${bookDetailsData?.title} book cover`}
              loading="lazy"
            />
            {bookDetailsData?.isbn !== undefined && (
              <div className="book-badge-isbn">
                {`ISBN: ${bookDetailsData.isbn}`}
              </div>
            )}
          </div>

          <div className="book-details-info">
            <div className="info-group">
              <h2 className="info-label">Title</h2>
              <p className="info-value title">
                {bookDetailsData?.title || "Not available"}
              </p>
            </div>

            <div className="info-group">
              <h2 className="info-label">Author</h2>
              <p className="info-value">{authorName || "Unknown author"}</p>
            </div>

            <div className="info-group">
              <h2 className="info-label">Publisher</h2>
              <p className="info-value">
                {bookDetailsData?.publisher || "Unknown publisher"}
              </p>
            </div>

            {publishedYear && <div className="info-group">
              <h2 className="info-label">Book Release Year</h2>
              <p className="info-value">
                {bookDetailsData?.publishedYear || "Unknown information about Book release year"}
              </p>
            </div>}

            <div className="info-group description">
              <h2 className="info-label">Description</h2>
              <div className="info-value">
                {bookDetailsData?.description?.value ||
                  bookDetailsData?.description ||
                  "No description available"}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
