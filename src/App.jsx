import { useState } from "react";
import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
function App() {
  const [actresses, setActresses] = useState([]);

  useEffect(() => {
    fetch("https://lanciweb.github.io/demo/api/actresses/")
      .then((response) => response.json())
      .then((data) => {
        setActresses(data);
      });
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Lista Attrici</h1>

      <div className="row">
        {actresses.map((actress) => (
          <div key={actress.id} className="col-4 mb-4">
            <div className="card h-100">
              <img
                src={actress.image}
                className="card-img-top"
                alt={actress.name}
              />

              <div className="card-body">
                <h5 className="card-title">{actress.name}</h5>
                <p>
                  <strong>Anno di nascita:</strong> {actress.birth_year}
                </p>
                <p>
                  <strong>Nazionalità:</strong> {actress.nationality}
                </p>
                <p>{actress.biography}</p>
                <p>
                  <strong>Riconoscimenti:</strong> {actress.awards}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
