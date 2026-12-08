
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";

import Home from "./components/views/Home";
import User from "./components/model/User";
import Navbar from "./components/views/Navbar";
import A from "./components/A";
import Card from "./components/Card";
import Formulaire from "./components/Formulaire";
import Compteur from "./components/Compteur";

// Exercice Cards

function CardsExercise() {
  return (
    <div>
      <h2 className="mb-4">Exercice Cards</h2>

      <div className="d-flex gap-3 flex-wrap">
        <Card nom="Masseur" prenom="Adil" image="/u1.png" />
        <Card nom="Bennouna" prenom="Youssef" image="/u1.png" />
        <Card nom="fahl" prenom="Akram" image="/u1.png" />
        <Card nom="nabi" prenom="Yassine" image="/u1.png" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/cards" element={<CardsExercise />} />

          <Route path="/api" element={<A />} />

          <Route path="/formulaire" element={<Formulaire />} />

          <Route path="/user/:id" element={<User />} />
          <Route path="/useeffect" element={<Compteur />} />
        </Routes>
      </div>
    </Router>
  );
}





