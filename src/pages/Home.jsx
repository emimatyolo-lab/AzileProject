import { Link } from 'react-router-dom'
import { services } from '../siteData.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Azile Mhlophe’s School of Legal Mastery</p>
          <h1>Simplifying the Law. Empowering Students. Building Legal Excellence.</h1>
          <p className="lead">Dedicated legal tutoring and academic support for LLB and postgraduate law students.</p>
          <p className="tagline">UNDERSTAND THE LAW • APPLY THE LAW • MASTER THE LAW</p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-gold">Contact Us for Tutorials</Link>
            <Link to="/services" className="btn btn-outline-light">Explore Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow center">
          <h2>Welcome to the School of Legal Mastery</h2>
          <div className="gold-rule center" />
          <p>
            Welcome to a student-centred legal tutoring and academic support platform committed to helping
            LLB and postgraduate law students understand, apply and master the law. We transform complex
            legal concepts into clear, comprehensive and practical learning experiences.
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="container two-col">
          <div className="card">
            <h3>Understand</h3>
            <p>Break down prescribed material, legislation and case law into clear, meaningful lessons that explain not only what the law says, but why and how it operates.</p>
          </div>
          <div className="card">
            <h3>Apply</h3>
            <p>Develop the ability to identify legal issues, analyse facts, support arguments with authority and prepare structured answers for assignments and examinations.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">How We Help</h2>
          <div className="gold-rule center" />
          <div className="grid-3">
            {services.slice(0, 3).map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="center mt">
            <Link to="/services" className="btn btn-navy">View all services</Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container center">
          <h2>Ready to begin your legal mastery journey?</h2>
          <p>Contact us to enquire about your module, tutorial programme or academic support needs.</p>
          <Link to="/register" className="btn btn-gold">Send an Enquiry</Link>
        </div>
      </section>
    </>
  )
}
