import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries";
const worldPromise = fetch("https://openapi.programming-hero.com/api/all").then(
  (res) => res.json()
);

function App() {
  return (
    <>
      <h1 className="comp-center">Travel all Countries</h1>
      <Suspense
        fallback={<h1 className="comp-center">Loading.............</h1>}
      >
        <Countries worldPromise={worldPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
