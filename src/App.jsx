import LandingPage from "@components/LandingPage";
import DetailsPage from "@components/DetailsPage";
import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const ROOT_OPEN_BOOK_API_PATH = "https://openlibrary.org";

function App() {
  const [bookList, setBookList] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState();
  const [errorResponseState, setErrorState] = useState({});

  async function handleSearchFormSubmit(searchTermValue) {
    setSearchTerm(searchTermValue.trim());
    try {

      setLoading(true);
      const response = await axios.get(
        `${ROOT_OPEN_BOOK_API_PATH}/search.json`,
        {
          params: { title: searchTermValue.trim() },
        }
      ); 

      if (response.data?.docs && response.status === 200) {
        setBookList(response.data.docs);
        setErrorState({})
      }
    } catch (error) {
      console.error("Book API Search call failed:", error);
      setBookList([])
      setErrorState((prevErrorObjState) => {
        const newState = { ...prevErrorObjState };
        if (error.message) newState.message = error.message;
        if (error.status) newState.status = error.status;
        return newState;
      });
    } finally {
      setLoading(false);
    }
  }
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            bookList={bookList}
            isLoading={isLoading}
            inputValue={searchTerm}
            errorHttpResponseData={errorResponseState}
            onHandleSubmitSearch={handleSearchFormSubmit}
          />
        }
      />
      <Route path="/book/:id" element={<DetailsPage />} />
    </Routes>
  );
}

export default App;
