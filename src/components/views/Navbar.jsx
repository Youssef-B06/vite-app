
import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {

const menu = [
  { name: "Accueil", path: "/" },
  { name: "Cards", path: "/cards" },
  { name: "API Users", path: "/api" },
  { name: "Formulaire", path: "/formulaire" },
  { name: "useEffect", path: "/useeffect" },
  { name: "Utilisateur 1", path: "/user/1" },
  { name: "Utilisateur 2", path: "/user/2" }
];

  return (
    <nav className="navbar bg-dark p-3">
      <div className="container d-flex flex-wrap gap-3">

        <span className="navbar-brand text-white">
          React Exercices
        </span>

        <div className="d-flex flex-wrap gap-2">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive
                  ? "btn btn-light btn-sm"
                  : "btn btn-outline-light btn-sm"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  );
}

