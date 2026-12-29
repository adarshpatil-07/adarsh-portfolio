import Hero from '../components/home/Hero';
import GitHubActivity from '../components/home/GitHubActivity';
import Projects from '../components/home/Projects';
import OpenSource from '../components/home/OpenSource';
import Journey from '../components/home/Journey';
import Skills from '../components/home/Skills';
import Articles from '../components/home/Articles';
import About from '../components/home/About';
import Interests from '../components/home/Interests';
import Contact from '../components/home/Contact';

function Home() {
  return (
    <>
      <main>
        <Hero />
        <GitHubActivity />
        <Projects />
        <OpenSource />
        <section className="hairline-b scroll-mt-16 py-8">
          <div className="page-container">
            <div className="grid grid-cols-1 gap-9 lg:grid-cols-12">
              <Journey />
              <div className="space-y-8 lg:col-span-5">
                <Skills />
                <Articles />
              </div>
            </div>
          </div>
        </section>
        <section className="hairline-b scroll-mt-16 py-8">
          <div className="page-container">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <About />
              <Interests />
            </div>
          </div>
        </section>
        <div className="page-container">
          <Contact />
        </div>
      </main>
    </>
  );
}

export default Home;   
