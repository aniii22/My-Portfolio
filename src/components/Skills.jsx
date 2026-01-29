const Skills = () => {
  return (
    <section id="skills" className="section light">
      <h2>Technical Skills</h2>

      <div className="grid-3">
        <div className="card center">
          <h3>Programming</h3>
          <div className="tags">
            <span>Java</span>
            <span>SQL</span>
          </div>
        </div>

        <div className="card center">
          <h3>Frontend</h3>
          <div className="tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>ReactJS</span>
          </div>
        </div>

        <div className="card center">
          <h3>Tools</h3>
          <div className="tags">
            <span>Git</span>
            <span>IoT</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
