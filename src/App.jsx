import { useState } from "react";
import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  useEffect(() => {
    fetch("https://lanciweb.github.io/demo/api/actresses/")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
      });
  }, []); // array vuoto = eseguito solo al caricamento

  return (
    <div>
      <h1>Lista Attrici</h1>
    </div>
  );
}

export default App;
