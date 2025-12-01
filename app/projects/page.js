import ProjectCard from '@/components/ProjectCard'
import styles from './projects.module.css'

export const metadata = {
  title: 'Projets - Chenlkaoui Fatma',
  description: 'Découvrez mes projets en développement web',
}

export default function Projects() {
  const projects = [
    {
  id: 1,
  title: "React Router Movies App",
  description: "Application web construite avec React permettant d’afficher une liste de films avec leurs images, descriptions, notes et bandes-annonces. Chaque film possède sa propre page de détails grâce à React Router. L’interface est simple, responsive et utilise Bootstrap pour la mise en forme.",
  technologies: [ "React JS","React Router DOM","Bootstrap","JavaScript","HTML/CSS"],
  image: "/images/project-movies.jpg",
  year: "2025",
  category: "Web Development"
},
 {  id: 2,
  title: "React Shoes Store — Boutique de Bottines",
  description: "Application React affichant une collection de bottines pour femmes. Chaque produit possède son image, nom, description, prix et un bouton de commande. Le projet est entièrement basé sur la modularisation : chaque élément du produit est séparé dans un composant dédié, rendant le code propre, réutilisable et facile à maintenir.",
  technologies: ["React JS","JSX","CSS","JavaScript","Modular Components"],
  image: "/images/project-shoes.jpg",
  year: "2025",
  category: "Web Development"
},
 {
  id: 3,
  title: "Profil App React — Affichage Dynamique avec Timer",
  description:"Application React permettant d’afficher dynamiquement le profil d’une personne comprenant son nom complet, sa bio, sa profession et sa photo. L’application inclut également un timer qui calcule en temps réel le nombre de secondes écoulées depuis le montage du composant. L’utilisateur peut afficher ou masquer le profil via un bouton interactif.",
  technologies: ["React JS (Class Components)","JavaScript","CSS"],
  image: "/images/project-profile-app.jpg",
  year: "2025",
  category: "Web Development"
},
{
  id: 4,
  title: "ToDo App — Gestion de tâches avec Redux Toolkit",
  description:"Application React permettant de gérer une liste de tâches : ajout, modification, validation et filtrage. L’état global est entièrement géré avec Redux Toolkit, offrant une structure claire, performante et scalable. L’utilisateur peut afficher toutes les tâches, filtrer selon leur statut et modifier ou valider chaque tâche individuellement.",
  technologies: ["React 18","Redux Toolkit","React-Redux","JavaScript ES6+","CSS"],
  image: "/images/project-todo-redux.jpg",
  year: "2025",
  category: "Web Development"
},
{
  id: 5,
  title: "User List App — Fetch API avec Axios",
  description:"Application React permettant d’afficher une liste d’utilisateurs récupérés depuis l’API publique JSONPlaceholder. L’application utilise Axios pour effectuer les requêtes HTTP, useEffect pour charger les données au montage du composant, et useState pour stocker et afficher dynamiquement les informations des utilisateurs (nom, email, ville).",
  technologies: ["React JS","Axios","JavaScript ES6+","CSS"],
  image: "/images/project-userlist.jpg",
  year: "2025",
  category: "Web Development"
},

  ]

  const categories = ["Tous", "Web Development", "Designe", ""]

  return (
    <div className={styles.projectsPage}>
      {/* Hero Section */}
      <section className={styles.projectsHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>Mes Projets</h1>
          <p className={styles.pageSubtitle}>
            Découvrez mes réalisations en développement web 
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.projectsGrid}>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>Intéressé par mon travail ?</h2>
            <p>N'hésitez pas à me contacter pour discuter de vos projets</p>
            <a href="/contact" className="btn">Me Contacter</a>
          </div>
        </div>
      </section>
    </div>
  )
}