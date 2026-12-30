import Icon from './Icon';

export default function SocialLinks({ links }) {
  return (
    <ul className="social-links">
      {links.map(({ icon, label, url }) => (
        <li key={icon}>
          <a href={url} aria-label={label}>
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
