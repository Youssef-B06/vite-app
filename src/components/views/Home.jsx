
import { Link } from "react-router-dom";

function Home() {

  const exercices = [
    {
      titre: "Cards",
      description: "Like, Dislike et Commentaires",
      lien: "/cards",
      icon: "👍"
    },
    {
      titre: "API Users",
      description: "Liste des 10 utilisateurs avec API",
      lien: "/api",
      icon: "👥"
    },
    {
      titre: "Formulaire",
      description: "Formulaire avec Checkbox",
      lien: "/formulaire",
      icon: "📝"
    },
    {
      titre: "Utilisateur 1",
      description: "Profil du premier utilisateur",
      lien: "/user/1",
      icon: "👤"
    },
    {
      titre: "Utilisateur 2",
      description: "Profil du deuxième utilisateur",
      lien: "/user/2",
      icon: "👤"
    },
    {
  titre: "useEffect",
  description: "Compteur avec useState et useEffect",
  lien: "/useeffect",
  icon: "⏱️"
 },
  ];

  return (
    <div className="container py-4">

      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Bienvenue sur Exercices 
        </h1>

        <p className="text-muted">
          Découvrez tous les exercices réalisés
          avec React JS.
        </p>
      </div>

      <div className="row g-4">

        {exercices.map((exercice, index) => (

          <div
            className="col-12 col-md-6 col-lg-4"
            key={index}
          >
            <div className="card h-100 shadow-sm border-0">

              <div className="card-body text-center p-4">

                <div style={{ fontSize: "45px" }}>
                  {exercice.icon}
                </div>

                <h4 className="mt-3">
                  {exercice.titre}
                </h4>

                <p className="text-muted">
                  {exercice.description}
                </p>

                <Link
                  to={exercice.lien}
                  className="btn btn-primary w-100 mt-2"
                >
                  Voir l'exercice
                </Link>

              </div>
            </div>
          </div>

        ))}

      </div>
    </div>
  );
}

export default Home;
