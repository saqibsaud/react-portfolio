import Icon from './Icon';

export default function Testimonials({ testimonials }) {
  return (
    <section id="testimonials">
      <div className="row icon-split">
        <h2>
          <Icon name="quote" />
          <span>Testimonials</span>
        </h2>
        <div>
          {testimonials.map(({ text, user }) => (
            <figure key={user}>
              <blockquote>{text}</blockquote>
              <figcaption>&mdash; {user}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
