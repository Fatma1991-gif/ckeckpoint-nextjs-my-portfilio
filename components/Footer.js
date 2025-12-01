import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
   
    { icon: '💻', href: 'https://github.com/Fatma1991-gif', label: 'GitHub' },
    { icon: '📧', href: 'fatmachenkaoui15@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/about', label: 'À Propos' },
    { href: '/projects', label: 'Projets' },
    { href: '/contact', label: 'Contact' }
  ]

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          {/* About Section */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Chenkaoui Fatma</h3>
            <p className={styles.footerDescription}>
              Étudiante en développement web, passionnée par la création
              d’expériences innovantes et de technologies intelligentes.
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Navigation</h3>
            <ul className={styles.footerLinks}>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Contact</h3>
            <ul className={styles.contactInfo}>
              <li>📧fatmachenkaoui15@gmail.com</li>
              <li>📱 (+216) 24 452 793</li>
              <li>📍 Tataouie, Tunisie</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Chenkaoui Fatma. Tous droits réservés.</p>
          <p>Développé avec ❤️ et Next.js</p>
        </div>
      </div>
    </footer>
  )
}