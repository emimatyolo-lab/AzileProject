import PageHeader from '../components/PageHeader.jsx'
import { founder, values } from '../siteData.js'

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Who we are, what we believe and where we are going." />
      <section className="section">
        <div className="container about-grid">
          <div className="founder-photo">
            <img
              src="/founder-portrait.jpg"
              alt="Azile Mhlophe, founder of the School of Legal Mastery"
              width="768"
              height="960"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h2>{founder.name}</h2>
            <p className="muted">{founder.title}</p>
            <div className="gold-rule" />
            {founder.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container two-col">
          <div className="card"><h3>Our Vision</h3><p>{founder.vision}</p></div>
          <div className="card"><h3>Our Mission</h3><p>{founder.mission}</p></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="center">Our Teaching Approach</h2>
          <div className="gold-rule center" />
          <div className="grid-3">
            {values.map((value) => (
              <div className="card" key={value.title}><h3>{value.title}</h3><p>{value.text}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
