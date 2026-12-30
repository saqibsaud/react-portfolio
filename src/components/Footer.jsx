import Icon from './Icon';
import SocialLinks from './SocialLinks';

export default function Footer({ data }) {
  return (
    <footer>
      <a className="go-top" href="#home" aria-label="Back to top">
        <Icon name="up" />
      </a>
      <SocialLinks links={data.social} />
      <p>
        &copy; {new Date().getFullYear()} {data.name}
      </p>
      <p>
        Based on a template by <a href="https://github.com/tbakerx/react-resume-template">Tim Baker</a>, design by{' '}
        <a href="https://www.styleshout.com/">Styleshout</a>
      </p>
    </footer>
  );
}
