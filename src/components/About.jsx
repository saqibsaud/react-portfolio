import Icon from './Icon';

export default function About({ data }) {
  const { city, state } = data.address;
  return (
    <section id="about">
      <div className="row split">
        <img className="profile-pic" src={`/images/${data.image}`} alt={data.name} width="600" height="600" />
        <div>
          <h2>About Me</h2>
          <p>{data.bio}</p>
          <div className="about-details">
            <div>
              <h2>Contact Details</h2>
              <address>
                {data.name}
                <br />
                {city}, {state}
                <br />
                <a href={`tel:${data.phone.replace(/\s/g, '')}`}>{data.phone}</a>
                <br />
                <a href={`mailto:${data.email}`}>{data.email}</a>
              </address>
            </div>
            <a href={`/${data.resumedownload}`} className="button" download>
              <Icon name="download" /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
