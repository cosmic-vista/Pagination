import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageClick = (pageNum) => {
    setCurrentPage(pageNum);
  };

  const fetchPosts = async () => {
    const res = await axios.get(
      `https://dummyjson.com/products?limit=12&skip=${
        (currentPage - 1) * 10
      }&select=title,id,images`
    );
    console.log("Posts fetched:", res.data.products);
    setPosts(res.data.products);
    setTotalPages(Math.ceil(res.data.total / 10));
  };

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);

  return (
    <>
      <h1>Product Details </h1>
      <div className="user__grid">
        {posts.map((post, index) => (
          <div className="container__product" key={index}>
            <span>{post.id}</span>

            <img className="image__div" src={post.images[0]} alt={post.name} />
            <h3>{post.title}</h3>
          </div>
        ))}
      </div>

      <div className="Pagination__div">
        <div>
          <button onClick={() => setCurrentPage(currentPage - 1)}>⏮️</button>
        </div>
        <div>
          {[...Array(totalPages)].map((_, i) => (
            <span key={i}>
              <button onClick={() => handlePageClick(i + 1)}>{i + 1}</button>
            </span>
          ))}
        </div>
        <div>
          <button onClick={() => setCurrentPage(currentPage + 1)}>⏭️</button>
        </div>
      </div>
      <h1>{currentPage}</h1>
    </>
  );
}

export default App;
