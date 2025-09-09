import Header from "../components/Header"
import Footer from "../components/Footer"
import styles from "../styles/Start.module.scss"
import { useState } from "react"

export default function Start() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zip: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("✅ Application started!\n" + JSON.stringify(form, null, 2))
  }

  return (
    <>
      <Header />
      <main className={styles.start}>
        <div className={styles.formWrapper}>
          {/* Progress Bar */}
          <div className={styles.progress}>
            <span className={styles.stepActive}>Step 1</span>
            <div className={styles.bar}>
              <div className={styles.fill}></div>
            </div>
            <span>Step 3</span>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h1>Start Your Application</h1>
            <p>Tell us a bit about yourself to begin your mortgage journey.</p>

            <form onSubmit={handleSubmit}>
              <div className={styles.grid}>
                <div>
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Zip Code</label>
                <input
                  type="text"
                  name="zip"
                  value={form.zip}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className={styles.cta}>
                Continue →
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
