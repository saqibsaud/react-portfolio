import Icon from './Icon';

export default function Portfolio({ projects }) {
  return (
    <section id="portfolio">
      <div className="row">
        <h2>Check Out Some of My Works</h2>
        <ul className="projects">
          {projects.map(({ title, role, description, tech, image, url }) => (
            <li key={title} className="project">
              <img src={`/images/portfolio/${image}`} alt="" width="1200" height="675" loading="lazy" />
              <div className="project-body">
                <h3>
                  {url ? (
                    <a href={url}>
                      {title} <Icon name="link" />
                    </a>
                  ) : (
                    title
                  )}
                </h3>
                <p className="role">{role}</p>
                <p>{description}</p>
                {tech && (
                  <ul className="tags" aria-label="Built with">
                    {tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
