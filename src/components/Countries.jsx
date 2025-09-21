import React, { use, useState } from "react";
import Country from "./Country/Country";

const Countries = ({ worldPromise }) => {
  const worldData = use(worldPromise);
  const countries = worldData.countries;
  const [visitedCountry, setvisitedCountry] = useState([]);
  const visitedCountryHandler = (country) => {
    const visitedstate = [...visitedCountry, country];
    setvisitedCountry(visitedstate);
  };
  console.log(visitedCountry);

  return (
    <div className="comp-center">
      <h2>All countries:{countries.length}</h2>
      <h2>Visited country: {visitedCountry.length}</h2>

      <div className="cards">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            visitedCountryHandler={visitedCountryHandler}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
