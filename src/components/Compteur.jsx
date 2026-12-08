
import { useState, useEffect } from "react";

function Compteur() {
  const [compteur, setCompteur] = useState(0);

  function handleClick() {
    setCompteur(compteur + 1);
  }

  useEffect(() => {
    document.title = `Vous avez cliqué ${compteur} fois`;
  }, [compteur]);

  return (
    <div className="container mt-5">
      <h1>Exercice useEffect</h1>

      <p>Compteur : {compteur}</p>

      <button
        className="btn btn-primary"
        onClick={handleClick}
      >
        Cliquer : {compteur}
      </button>
    </div>
  );
}

export default Compteur;
