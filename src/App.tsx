import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { projects } from './data/projects';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <ProjectsGrid projects={projects} />
      <About />
      <Footer />
    </div>
  );
}

export default App;
