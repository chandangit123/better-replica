import Header from "../components/Header"
import Footer from "../components/Footer"
import styles from "../styles/Calculator.module.scss"
import { useState } from "react"

export default function Calculator() {
  const [loan, setLoan] = useState(200000)
  const [rate, setRate] = useState(5)
  const [years, setYears] = useState(30)

  const monthlyRate = rate / 100 / 12
  const payments = years * 12
  const monthly = (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -payments))

  return (
    <>
      <Header />
      <main className={styles.calc}>
        <section className={styles.hero}>
          <h1>Mortgage Calculator</h1>
          <p>Estimate your monthly payments instantly</p>
        </section>

        <section className={styles.content}>
          <div className={styles.formCard}>
            <label>Loan Amount</label>
            <input type="number" value={loan} onChange={e => setLoan(e.target.value)} />
            
            <label>Interest Rate (%)</label>
            <input type="number" value={rate} onChange={e => setRate(e.target.value)} />
            
            <label>Term (years)</label>
            <input type="number" value={years} onChange={e => setYears(e.target.value)} />
          </div>

          <div className={styles.resultCard}>
            <h2>Estimated Monthly Payment</h2>
            <p className={styles.result}>${monthly.toFixed(2)}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
