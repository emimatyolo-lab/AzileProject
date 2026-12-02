import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { contact, whatsappLink } from '../siteData.js'

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Enquire about a module, tutorial programme or academic support service." />
      <section className="section">
        <div className="container grid-3">
          <div className="card center">
            <h3>WhatsApp</h3>
            <p>{contact.whatsappDisplay}</p>
            <a className="btn btn-gold" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <div className="card center">
            <h3>Email</h3>
            <p>{contact.email}</p>
            <a className="btn btn-navy" href={`mailto:${contact.email}`}>Send an email</a>
          </div>
          <div className="card center">
            <h3>Enrolment</h3>
            <p>Tell us about your module, year of study and academic needs.</p>
            <Link className="btn btn-navy" to="/register">Complete Enquiry Form</Link>
          </div>
        </div>
        <div className="center mt">
          <p>Ready to begin?</p>
          <Link to="/register" className="btn btn-outline">Go to Enrolment Enquiry</Link>
        </div>
      </section>
    </>
  )
}
