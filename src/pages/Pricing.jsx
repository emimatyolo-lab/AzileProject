import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { pricingOptions } from '../siteData.js'

export default function Pricing() {
  return (
    <>
      <PageHeader title="Pricing" subtitle="Starting prices for academic support. Monthly tutoring and research rates are flexible and negotiable." />
      <section className="section">
        <div className="container">
          <h2 className="center">Service Pricing</h2>
          <div className="gold-rule center" />
          <div className="grid-4">
            {pricingOptions.map((option) => (
              <div className="card center" key={option.name}>
                <h3>{option.name}</h3>
                <div className="price">{option.price}</div>
                <p className="muted">{option.unit}</p>
                <p>{option.description}</p>
                <Link to={`/register?package=${encodeURIComponent(option.name)}`} className="btn btn-navy full">Enquire</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="center">Choose Your Learning Format</h2>
          <div className="gold-rule center" />
          <div className="two-col">
            <div className="card">
              <h3>Online Tutorials</h3>
              <p>Access structured tutorials, learning materials and academic guidance regardless of geographical location.</p>
            </div>
            <div className="card">
              <h3>In-Person Tutorials</h3>
              <p>Participate in in-person tutorial sessions where arrangements permit.</p>
            </div>
          </div>
          <div className="center mt">
            <Link to="/register" className="btn btn-gold">Contact Us for Programme and Fee Details</Link>
          </div>
        </div>
      </section>
    </>
  )
}
