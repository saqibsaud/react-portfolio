import Icon from './Icon';
import SocialLinks from './SocialLinks';

export default function Header({ data }) {
  return (
    <header id="home">
      <h1>I'm {data.name}</h1>
      <p className="intro">
        I'm a {data.address.city} based <strong>{data.occupation}</strong>. {data.description}
      </p>
      <SocialLinks links={data.social} />
      <a className="scrolldown" href="#about" aria-label="Scroll to About">
        <Icon name="down" />
      </a>
    </header>
  );
}
