import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import GitHubActivity from '../components/home/GitHubActivity';
import Projects from '../components/home/Projects';
import OpenSource from '../components/home/OpenSource';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GitHubActivity />
        <Projects />
        <OpenSource />
      </main>
    </>
  );
}

export default Home;   
