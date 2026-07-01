import React from "react";

const countries = [
  {
    name: "India",
    value: "IN",
    cities: ["New Delhi", "Mumbai", "Bangalore", "Chennai"],
  },
  {
    name: "United States",
    value: "US",
    cities: ["New York", "Los Angeles", "Chicago", "Houston"],
  },
  {
    name: "United Kingdom",
    value: "UK",
    cities: ["London", "Manchester", "Birmingham", "Liverpool"],
  },
  {
    name: "Canada",
    value: "CA",
    cities: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
  },
  {
    name: "Australia",
    value: "AU",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth"],
  },
];
const Countries = () => {
  const [selectedCountry, setSelectedCountry] = React.useState("");

  const cities =
    countries.find((item) => item.value === selectedCountry)?.cities || [];

  return (
    <div>
      <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
        <option value="">Select Country</option>
        {countries.map((item) => (
          <option key={item.value} value={item.value}>
            {item.name}
          </option>
        ))}
      </select>
      <select disabled={!cities.length}>
        <option value="">Select City</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Countries;
