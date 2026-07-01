import React from "react";

const debouncing = (func, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
};
const throttling = (func, limit) => {
  let timer = false;
  return (...args) => {
    if (!timer) {
      func(...args);
      timer = true;
      setTimeout(() => {
        timer = false;
      }, limit);
    }
  };
};
const SearchFilter = () => {
  const [searchTerm, setSearchTerm] = React.useState("");

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  const debouncedSearch = React.useMemo(
    () => throttling(handleSearchChange, 500),
    [],
  );
  return (
    <div>
      <input
        type="text"
        // value={searchTerm}
        onChange={debouncedSearch}
        placeholder="Search..."
      />
      {searchTerm && <p>Searching for: {searchTerm}</p>}
    </div>
  );
};

export default SearchFilter;
