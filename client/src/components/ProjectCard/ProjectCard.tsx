import type { ReactElement } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { FiImage } from "react-icons/fi";
import type { IProject, IProjectMedia } from "../../types/Project";
import { SkillList, SkillTag } from "../SkillTag/SkillTag";
import { ProjectDetail } from "../ProjectDetail/ProjectDetail";
import styles from "./ProjectCard.module.css";

interface IProjectCardProps
{
    project: IProject;
}

// A project's cover thumbnail (from imageUrl) doubles as the first gallery slide when no
// explicit media has been curated yet, so "View details" always has something to open once
// there's an image at all.
function resolveGallery(project: IProject): IProjectMedia[]
{
    if (project.media.length > 0)
    {
        return project.media;
    }

    return project.imageUrl ? [{ url: project.imageUrl, caption: null, kind: "Screenshot" }] : [];
}

// ProjectCard displays a single project card with title, description, skills, and links to live
// site and source code. A cover image, longer description, and a media gallery (screenshots,
// architecture/UML diagrams) are available behind "View details" without inflating the card itself
export function ProjectCard({ project }: IProjectCardProps): ReactElement
{
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isTruncated, setIsTruncated] = useState(false);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const gallery = resolveGallery(project);

    useLayoutEffect(() =>
    {
        function measure(): void
        {
            const el = descriptionRef.current;

            if (el)
            {
                setIsTruncated(el.scrollHeight - el.clientHeight > 1);
            }
        }

        measure();
        window.addEventListener("resize", measure);

        return () => window.removeEventListener("resize", measure);
    }, [project.description]);

    const canOpenDetail = isTruncated || gallery.length > 0;

    return (
        <article className={styles.card}>
            {project.imageUrl && (
                <button
                    type="button"
                    className={styles.cover}
                    onClick={() => setIsDetailOpen(true)}
                    aria-label={`View ${project.title} details`}
                >
                    <img src={project.imageUrl} alt="" loading="lazy" />
                    {gallery.length > 1 && (
                        <span className={styles.coverBadge}>
                            <FiImage aria-hidden="true" /> {gallery.length}
                        </span>
                    )}
                </button>
            )}

            <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p ref={descriptionRef} className={styles.description}>{project.description}</p>

                {canOpenDetail && (
                    <button type="button" className={styles.viewDetails} onClick={() => setIsDetailOpen(true)}>
                        View details
                    </button>
                )}

                <SkillList>
                    {project.skills.map((skill) => (
                        <SkillTag key={skill} label={skill} />
                    ))}
                </SkillList>
                <div className={styles.links}>
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live site</a>
                    )}
                    {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source</a>
                    )}
                </div>
            </div>

            {isDetailOpen && (
                <ProjectDetail
                    project={project}
                    media={gallery}
                    initialIndex={0}
                    onClose={() => setIsDetailOpen(false)}
                />
            )}
        </article>
    );
}
