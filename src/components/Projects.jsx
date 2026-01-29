const Projects = () => {
  return (
    <section id="projects" className="section">
      <h2>Featured Projects</h2>

      <div className="grid-2">
        <div className="card">
          <h3>
            PetCare Cabin <span className="year">2025</span>
          </h3>
          <p>A responsive pet care website with modern UI.</p>
          <ul>
            <li>Login & Signup system</li>
            <li>Online booking for pet services</li>
            <li>Admin panel for bookings</li>
            <li>Mobile-first responsive design</li>
          </ul>
          <div className="tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="card">
          <h3>
            IoT Smart Dustbin <span className="year">2022–23</span>
          </h3>
          <p>Arduino-based automated waste management system.</p>
          <ul>
            <li>Motion sensor lid opening</li>
            <li>Hands-free operation</li>
            <li>Improves hygiene & sustainability</li>
          </ul>
          <div className="tags">
            <span>Arduino</span>
            <span>IoT</span>
            <span>C++</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
