import React from 'react';
import Sidebar from '../components/Sidebar';
import About from '../components/About';
import News from '../components/News';
import ProjectsSection from '../components/ProjectsSection';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { growthFilm } from '../data/personalData';

export default function Home() {
  return (
    <div id="main" className="academic-main" role="main">
      <Sidebar />
      <article className="page" itemScope itemType="http://schema.org/CreativeWork">
        <meta itemProp="headline" content="Minxiang Chen - Homepage" />
        <div className="page__inner-wrap">
          <section className="page__content" itemProp="text">
            <About />
            <hr />
            <News />
            <hr />
            <ProjectsSection />
            <hr />
            <Education />
            <hr />
            <Skills />
            <hr />
            <Contact />
            <hr />
            <section id="my-growth" className="section-content" aria-labelledby="my-growth-title">
              <h1 id="my-growth-title"><span aria-hidden="true">🌱</span> My Growth</h1>
              <p>{growthFilm.period}</p>
              <p><a id="growth-film-title" href={growthFilm.url}>{growthFilm.title}</a></p>
              <video
                className="project-demo-video"
                src={growthFilm.url}
                poster={growthFilm.poster}
                aria-labelledby="growth-film-title"
                controls
                playsInline
                preload="none"
              />
            </section>
          </section>
        </div>
      </article>
    </div>
  );
}
