import Image from 'next/image';
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Bonjour, je suis <span className={styles.highlight}>Chenkaoui Fatma</span>
              </h1>
              <h2 className={styles.heroSubtitle}>
                
              </h2>
              <p className={styles.heroDescription}>
                Étudiante en Software Development Bootcamp with AI skills. Passionnée par l'analyse de données et les technologies intelligentes, 
                je me distingue par ma rigueur, mon esprit analytique et ma capacité d'adaptation.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/projects" className="btn">
                  Voir mes projets
                </Link>
                <Link href="/contact" className={`btn ${styles.btnSecondary}`}>
                  Me contacter
                </Link>
              </div>
            </div>
           <div className={styles.heroImage}>
           <div className={styles.imageWrapper}>
             <Image
              src="/image/fatma.jpeg"
              alt="Chenkaoui Fatma"
              width={350}
              height={350}
              className={styles.profileImage}
              />
           </div>
          </div>

          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className={`section ${styles.skillsSection}`}>
        <div className="container">
          <h2 className="section-title">Compétences Clés</h2>
          <div className={styles.skillsGrid}>
            <div className="card">
              <h3>💻 Développement Web</h3>
              <p>React, Node.js, Express, MongoDB, Next.js</p>
            </div>
            <div className="card">
              <h3>🤖 Data Science & IA</h3>
              <p>Python, Machine Learning, XGBoost, Feature Engineering</p>
            </div>
            <div className="card">
              <h3>📊 Big Data</h3>
              <p>PySpark, Hadoop HDFS, HBase, Distributed Systems</p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>5+</h3>
              <p className={styles.statLabel}>Projets Réalisés</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>3+</h3>
              <p className={styles.statLabel}>Stages Professionnels</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>2+</h3>
              <p className={styles.statLabel}>Certifications</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
