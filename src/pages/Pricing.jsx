import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { tutorialOptions } from '../siteData.js'

export default function Pricing() {
  return (
    <>
      <PageHeader title="Tutorial Enquiries" subtitle="Find the support that matches your module or academic needs." />
      <section className="section">
        <div className="container">
          <h2 className="center">Available Support</h2>
          <div className="gold-rule center" />
          <div className="grid-3">
            {tutorialOptions.map((option) => (
              <div className="card" key={option.name}>
                <h3>{option.name}</h3>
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
