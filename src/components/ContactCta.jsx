import Section from './Section'

function ContactCta({ data }) {
  return (
    <Section id="contact" title="Contact & Support">
      <div className="card contact-card">
        <p>
          Help this promising young athlete continue her journey from state podiums to national and
          international success.
        </p>
        <div className="contact-details">
          <p>Email: {data.contact.email}</p>
          <p>Phone: {data.contact.phone}</p>
        </div>
        <a href={`mailto:${data.contact.email}`} className="btn-primary">
          Support Her Journey
        </a>
      </div>
    </Section>
  )
}

export default ContactCta
