import styles from './ProjectsPage.module.css';
import ProjectCard from '../../components/ProjectCard/ProjectCard';

const ProjectsPage = () => {
    return (
      <div className={styles.projectsPage}>
        <ProjectCard
          title="Featured Project // 001"
          name="Ghost Protocol"
          description="A neural interface designed to operate beyond the limits of conventional hardware. Prototype status: unstable. User feedback: classified."
          serial="NF-001 / 2079"
        />
        <ProjectCard
          title="Featured Project // 059"
          name="Ghost Protocol"
          description="A neural interface designed to operate beyond the limits of conventional hardware. Prototype status: unstable. User feedback: classified."
          serial="NF-059 / 2079"
        />
        <ProjectCard
          title="Featured Project // 172"
          name="Ghost Protocol"
          description="A neural interface designed to operate beyond the limits of conventional hardware. Prototype status: unstable. User feedback: classified."
          serial="NF-172 / 2079"
        />
      </div>
    );
};

export default ProjectsPage;