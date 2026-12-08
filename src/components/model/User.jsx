
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setUser(null);
    setError("");

    const controller = new AbortController();

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Utilisateur introuvable");
        }
        return response.json();
      })
      .then((data) => setUser(data))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setError("Erreur de chargement");
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [id]);

  return (
    <div>
      <h1>Profil de l'utilisateur</h1>

      {error ? (
        <p>{error}</p>
      ) : user ? (
        <div>
          <p><strong>ID :</strong> {user.id}</p>
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>
        </div>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
}
