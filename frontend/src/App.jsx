import react from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreateBook from "./pages/CreateBook";
import DeleteBook from "./pages/DeleteBook";
import ShowBook from "./pages/ShowBook";
import UpdateBook from "./pages/UpdateBook";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books/createbook" element={<CreateBook />} />
      <Route path="/books/showbook/:id" element={<ShowBook />} />
      <Route path="/books/deletebook/:id" element={<DeleteBook />} />
      <Route path="/books/updatebook/:id" element={<UpdateBook />} />
    </Routes>
  );
}

export default App;
