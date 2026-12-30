function Block({ title, children }) {
  return (
    <div className="row split resume-block">
      <h2>
        <span>{title}</span>
      </h2>
      <div>{children}</div>
    </div>
  );
}

function Entry({ title, role, date, text, points }) {
  return (
    <article className="entry">
      <h3>{title}</h3>
      <p className="info">
        <em>{role}</em> <span aria-hidden="true">&bull;</span> {date}
      </p>
      {text && <p>{text}</p>}
      {points && (
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function Resume({ data }) {
  return (
    <section id="resume">
      <Block title="Work">
        {data.work.map((job) => (
          <Entry key={job.company} title={job.company} role={job.title} date={job.years} points={job.points} />
        ))}
      </Block>

      <Block title="Skills">
        <p>{data.skillmessage}</p>
        <dl className="skills">
          {data.skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                <ul className="tags">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Awards">
        <ul className="bullets">
          {data.awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </Block>

      <Block title="Education">
        {data.education.map((item) => (
          <Entry
            key={item.school}
            title={item.school}
            role={item.degree}
            date={item.graduated}
            text={item.description}
          />
        ))}
      </Block>
    </section>
  );
}
