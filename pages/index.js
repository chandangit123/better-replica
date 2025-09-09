import Header from "../components/Header"
import Footer from "../components/Footer"
import styles from "../styles/Home.module.scss"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.home}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Mortgages Made Simple</h1>
            <p>Fast, fair, and transparent home loans — all online, with no hidden fees.</p>
            <button className={styles.cta}>
              Get Started <ArrowRight size={18} />
            </button>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <div className={styles.card}>
            <h2>🏡 Buy a Home</h2>
            <p>Low rates and no unnecessary fees. We help you get your dream home faster.</p>
          </div>
          <div className={styles.card}>
            <h2>💰 Refinance</h2>
            <p>Save money on your existing mortgage with quick, hassle-free refinancing.</p>
          </div>
          <div className={styles.card}>
            <h2>📊 Calculator</h2>
            <p>Estimate your payments instantly with our interactive mortgage calculator.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
