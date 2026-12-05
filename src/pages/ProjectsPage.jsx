import Section from '../components/Section.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { useGo } from '../components/TransitionProvider.jsx';
import { ArrowLeft } from '../components/Icons.jsx';
import { PROJECTS } from '../config.js';

export default function ProjectsPage() {
  const go = useGo();
  return (
    <main className="wrap page" id="top">
      <button className="btn ghost glass sm back" type="button" onClick={() => go('/#projects')}><ArrowLeft /> Back to home</button>
      <Section id="all-projects" title="All Projects" sub={`Everything I’ve built so far (${PROJECTS.length}).`}>
        <div className="grid pgrid">{PROJECTS.map(p => <ProjectCard key={p.t} p={p} />)}</div>
      </Section>
    </main>
  );
}