import React from "react";

const InfinteScroll = () => {
  const [items, setItems] = React.useState();
  const [page, setPage] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const ref = React.useRef(null);
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
      );
      const data = await response.json();
      setItems((prevItems) => [...(prevItems || []), ...data]);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching data:", error);
    }
  };
  React.useEffect(() => {
    fetchData();
  }, [page]);

  const handleScroll = () => {
    if (
      ref.current.scrollTop + ref.current.clientHeight >=
        ref.current.scrollHeight &&
      !loading
    ) {
      setPage((prevPage) => prevPage + 1);
    }
  };
  React.useEffect(() => {
    document.addEventListener("scroll", handleScroll);
    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{ height: "500px", width: "500px", overflowY: "scroll" }}
      onScroll={handleScroll}
    >
      {items &&
        items.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      {loading && <p>Loading...</p>}
    </div>
  );
};

export default InfinteScroll;
