import { Background } from './components/Background';
import { Contact } from './components/Contact';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ImpactStrip } from './components/ImpactStrip';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import styles from './App.module.css';

export function App() {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className={styles.main}>
        <Hero />
        <ImpactStrip />
        <ExperienceSection />
        <Projects />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
