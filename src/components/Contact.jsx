const Contact = () => {
  return (
    <section id="contact" className="section">
      <h2>Get In Touch</h2>

      <div className="grid-2">
        <div>
          <p><b>Phone:</b> +91 7888291578</p>
          <p><b>Email:</b> kadamak1578@gmail.com</p>
          <p><b>Location:</b> Chembur, Mumbai</p>
        </div>

        <form className="card form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <textarea placeholder="Message"></textarea>
          <button className="btn-primary" type="button">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
