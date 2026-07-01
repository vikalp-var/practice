import React, { useMemo } from "react";

const Pagination = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(0);
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const PRODUCTS_PER_PAGE = 10;
  const handlePageChange = async (page) => {
    if (page < 1 || page > totalPages) return;
    try {
      setLoading(true);
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=95`,
      );
      const data = await response.json();
      setCurrentPage(page);
      setItems(data);
      setTotalPages(Math.ceil(data.length / PRODUCTS_PER_PAGE));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };
  React.useEffect(() => {
    handlePageChange(currentPage);
  }, [currentPage]);
  const currentItems = useMemo(
    () =>
      items.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE,
      ),
    [items, currentPage],
  );
  return (
    <div>
      {currentItems?.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          {"<"}
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button key={index + 1} onClick={() => handlePageChange(index + 1)}>
            {index + 1}
          </button>
        ))}
        <button
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          {">"}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
