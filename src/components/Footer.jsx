function Footer({ data }) {
  return (
    <footer className="footer">
      <p>
        Built to showcase {data.discipline.toLowerCase()} excellence and sponsorship potential for a
        rising athlete from {data.state}.
      </p>
    </footer>
  )
}

export default Footer
