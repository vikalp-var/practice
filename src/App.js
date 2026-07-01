import React from "react";
import Table from "./Components/Table";

const App = () => {
   const users = [
     { id: 1, name: "John", age: 28, city: "London" },
     { id: 2, name: "Alice", age: 22, city: "New York" },
     { id: 3, name: "Bob", age: 35, city: "Paris" },
     { id: 4, name: "David", age: 30, city: "Tokyo" },
     { id: 5, name: "Emma", age: 26, city: "Berlin" },
     { id: 6, name: "Sam", age: 40, city: "Delhi" },
     { id: 7, name: "Tom", age: 29, city: "Mumbai" },
     { id: 8, name: "Chris", age: 33, city: "Sydney" },
   ];
   const columns = [
     {
       header: "Name",
       accessor: "name",
     },
     {
       header: "Age",
       accessor: "age",
     },
     {
       header: "City",
       accessor: "city",
     },
   ];
  return (
    <div>
      <Table data={users} columns={columns} pageSize={3} />
    </div>
  );
};

export default App;
