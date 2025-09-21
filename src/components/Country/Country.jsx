import React, { useState } from "react";
import "./Country.css";
import Countries from "../Countries";

const Country = ({ country, visitedCountryHandler }) => {
  //   console.log(country);
  const [visited, setvisited] = useState(false);
  const VisitHandler = () => {
    visited ? setvisited(false) : setvisited(true);
    visitedCountryHandler(country);
  };
  return (
    <div className={`card  ${visited && "visitedback"}`}>
      <img src={country.flags.flags.png} alt="" />
      <h3>Name: {country.name.common}</h3>
      <h5>
        area: {country.area.area}
        {country.area.area > 300000 ? " (Big Country)" : " (small country)"}
      </h5>
      <button onClick={VisitHandler}>
        {visited ? " visited" : " not visited"}
      </button>
    </div>
  );
};

export default Country;
