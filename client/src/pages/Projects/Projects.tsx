import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";
import { useProjects } from "../../hooks/useProjects";
import { usePageMeta } from "../../hooks/usePageMeta";
import { useDelayedFlag } from "../../hooks/useDelayedFlag";
import { ProjectCard } from "../../components/ProjectCard/ProjectCard";
import { ProjectCardSkeletons } from "../../components/ProjectCard/ProjectCardSkeleton";
import { WakingNotice } from "../../components/Skeleton/Skeleton";
import { loadedInClass } from "../../components/Skeleton/loadedIn";
import styles from "./Projects.module.css";

const SKELETON_DELAY_MS = 200;
const WAKING_NOTICE_DELAY_MS = 3000;

export function Projects(): ReactElement
{
    usePageMeta(
        "Projects | Vincenzo R.",
        "A selection of projects built by Vincenzo R., spanning full-stack web apps, tools, and experiments."
    );

    const { projects, isLoading, error } = useProjects();
    const showProjects = import.meta.env.DEV || projects.length > 0;

    // Wait SKELETON_DELAY_MS before showing skeletons, so a warm API never flashes them
    const showSkeletons = useDelayedFlag(isLoading, SKELETON_DELAY_MS);
    const showNotice = useDelayedFlag(isLoading, WAKING_NOTICE_DELAY_MS);

    if (!isLoading && !showProjects)
    {
        return <Navigate to="/" replace/>;
    }

    return (
        <section className={styles.projects} aria-labelledby="projects-heading" aria-busy={isLoading}>
            <h1 id="projects-heading">Projects</h1>
            {showNotice && <WakingNotice />}

            {showSkeletons && (
                <div className={styles.projectGrid}>
                    <ProjectCardSkeletons />
                </div>
            )}
            {error && <p role="alert">{error}</p>}

            {/* No scroll-reveal on this page, so loaded cards always fade in */}
            {!isLoading && !error && (
                <div className={`${styles.projectGrid} ${loadedInClass}`}>
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            )}
        </section>
    );
}
