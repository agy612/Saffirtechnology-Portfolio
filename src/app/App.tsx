import { ProjectPage } from "./components/ProjectPage";
import { projects } from "./data/projects";

export default function App() {
  return (
    <div className="bg-black w-full min-h-screen overflow-hidden">
      {/* 
        Hero is now integrated into each ProjectPage.
        So we just map through projects.
      */}
      {projects.map((project) => (
        <ProjectPage key={project.id} project={project} />
      ))}
    </div>
  );
}
