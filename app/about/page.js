import styles from './about.module.css'

export const metadata = {
  title: 'À Propos - Chenkaoui Fatma',
  description: 'En savoir plus sur mon parcours et mes compétences',
}

export default function About() {
  const education = [
    {
      degree: "Étudiante en Software Development Bootcamp with AI skills",
      school: "Tataouine Hackerspace",
      period: "2025 - En cours",
      location: "Tataouine"
    },
    {
      degree: "licence en langue et littérature françaises - un diplôme universitaire de niveau bac+3-fondamental",
      school: "Institut Supérieur des langues de Gabes",
      period: "2018-2019",
      location: "Gabes"
    },
    {
      degree: "Baccalauréat",
      school: "Lycée Elmahrajen",
      period: "2010-2011",
      location: "Tataouine"
    }
  ]

  const experience = [
    {
      title: "J'ai une expérience dans une école privée en tant qu'enseiggnante de la langue française",
      company: "MONTOSSORI-Tataouine",
      period: "2021-2022-2023",
      description: " cette expérience m'a offert l'opportunité de collaborer avec des équipes pédagogiques expérimentées,d'accompagner les élèves dans leur apprentissage et de renforcer mon sens des responsabilités et de l'initiative."
    },
    {
      title: "une expérience dans une école privée en tant qu'enseiggnante de la langue française",
      company: "Nebras-Tataouine",
      period: "2024-2025",
      description: "une expérience qui m'a appris à m'adapter à différents profils d'élèves, à gérer des situations variées et à développer un sens accru de l'écoute et de la pédagogie."
    },
    {
      title: "une expérience associative",
      company: "Dar Elchaab/ Croissant rouge /Daaoi et eslah",
      period: "2018-2020",
      description: "Participer à cette association m'a permis de développer des compétences en organisation d'événements,tout en m'impliquant activement dans des projets à impact social."
    }
  ]

  const certifications = [
    {
  name: "Certificat de Secourisme",
  issuer: "Croissant Rouge Tunisien",
  year: "2020",
  icon: "⛑️"
},
{
  name: "Certification en Éducation Maternelle — Animatrice",
  issuer: "École Privée Montessori",
  year: "2022",
  icon: "👶"
},
  ]

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>À Propos de Moi</h1>
          <p className={styles.pageSubtitle}>
            Découvrez mon parcours, mes compétences et mes certifications
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className={styles.introCard}>
            <h2>Qui suis-je ?</h2>
            <p>
              Étudiante en Software Development Bootcamp with AI skills.au centre"Tataouine Hackerspace". Passionnée par l'analyse de données et les technologies 
              intelligentes, je me distingue par ma rigueur, mon esprit analytique et ma capacité d'adaptation.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className={`section ${styles.educationSection}`}>
        <div className="container">
          <h2 className="section-title">🎓 Éducation et Formation</h2>
          <div className={styles.timeline}>
            {education.map((edu, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h3>{edu.degree}</h3>
                  <h4>{edu.school}</h4>
                  <p className={styles.period}>{edu.period}</p>
                  <p className={styles.location}>📍 {edu.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">💼 Expérience Professionnelle</h2>
          <div className={styles.experienceGrid}>
            {experience.map((exp, index) => (
              <div key={index} className="card">
                <h3>{exp.title}</h3>
                <h4 className={styles.company}>{exp.company}</h4>
                <p className={styles.period}>{exp.period}</p>
                <p className={styles.description}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className={`section ${styles.certificationsSection}`}>
        <div className="container">
          <h2 className="section-title">📜 Certifications</h2>
          <div className={styles.certificationsGrid}>
            {certifications.map((cert, index) => (
              <div key={index} className="card">
                <div className={styles.certIcon}>{cert.icon}</div>
                <h3>{cert.name}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">🛠️ Compétences Techniques</h2>
          <div className={styles.skillsContainer}>
            <div className="card">
              <h3>Langages de Programmation</h3>
              <div className={styles.skillTags}>
                <span>Python</span>

                <span>JavaScript</span>br

                <span>HTML/CSS</span>
              </div>
            </div>
            <div className="card">
              <h3>Frameworks & Libraries</h3>
              <div className={styles.skillTags}>
                <span>React</span>

                <span>Node.js</span>
                
                <span>Express</span>
              </div>
            </div>
            <div className="card">
              <h3>Big Data & Bases de Données</h3>
              <div className={styles.skillTags}>
                <span>Hadoop</span>

                <span>HBase</span>

                <span>MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
