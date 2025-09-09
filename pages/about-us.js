import Header from "../components/Header"
import Footer from "../components/Footer"
import styles from "../styles/About.module.scss"
import { motion } from "framer-motion"

export default function About() {
  return (
    <>
      <Header />
      <main className={styles.about}>
        {/* Hero */}
        <section className={styles.hero}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
          >
            <h1>About Us</h1>
            <p>We’re on a mission to make homeownership faster, easier, and more accessible for everyone.</p>
          </motion.div>
        </section>

        {/* Mission */}
        <section className={styles.mission}>
          <div className={styles.card}>
            <h2>🌎 Our Mission</h2>
            <p>Better.com is reimagining the mortgage process with transparency and speed. No fees, no branches, just smarter technology.</p>
          </div>
          <div className={styles.card}>
            <h2>🤝 Our Team</h2>
            <p>A diverse group of innovators, engineers, and dreamers working together to simplify homeownership.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
