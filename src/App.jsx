import data from './data/resumeData.json';
import Nav from './components/Nav';
import Header from './components/Header';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <Header data={data.main} />
      <main>
        <About data={data.main} />
        <Resume data={data.resume} />
        <Portfolio projects={data.projects} />
        <Testimonials testimonials={data.testimonials} />
        <Contact data={data.main} />
      </main>
      <Footer data={data.main} />
    </>
  );
}
