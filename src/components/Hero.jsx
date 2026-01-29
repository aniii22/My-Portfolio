import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="hero">
      <img src={profile} className="profile" alt="Aniket Kadam" />
      <div className="badge">Open to Work</div>

      <h1>Aniket Santosh Kadam</h1>
      <h3>Full Stack Developer & IT Graduate</h3>

      <p className="hero-desc">
        Motivated IT graduate with expertise in web development, Java
        programming, and IoT projects.
      </p>

      <div className="hero-contact">
        <span>📞 +91 7888291578</span>
        <span>📧 kadamak1578@gmail.com</span>
        <span>📍 Chembur, Mumbai</span>
      </div>
    </section>
  );
};

export default Hero;
