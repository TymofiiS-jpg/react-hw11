import { NavLink, Route, Routes } from "react-router";
import "./App.css";
import Home from "./Pages/Home";
import Posts from "./Pages/Posts";
import PostDetails from "./Pages/PostDetails";

function App() {
  return (
    <div>
      <nav>
        <NavLink to="/">Main</NavLink>
        <NavLink to="/posts">Articles</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />
      </Routes>
    </div>
  );
}

export default App;
