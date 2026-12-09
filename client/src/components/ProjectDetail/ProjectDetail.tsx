import type { MouseEvent, ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronLeft, FiChevronRight, FiGitBranch, FiImage, FiX } from "react-icons/fi";
import type { IProject, IProjectMedia } from "../../types/Project";
import { SkillList, SkillTag } from "../SkillTag/SkillTag";
import { LinkButton } from "../LinkButton/LinkButton";
import styles from "./ProjectDetail.module.css";

interface IProjectDetailProps
{
    project: IProject;
    media: IProjectMedia[];
    initialIndex: number;
    onClose: () => void;
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';


// A modal dialog for viewing a project's media and details.
//  Supports keyboard navigation (arrow keys to switch media, escape to close, tab/shift-tab to cycle focus within the dialog).
export function ProjectDetail({ project, media, initialIndex, onClose }: IProjectDetailProps): ReactElement
{
    const [index, setIndex] = useState(initialIndex);
    const dialogRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<Element | null>(document.activeElement);
    const hasMultiple = media.length > 1;
    const current = media[index];

    useEffect(() =>
    {
        dialogRef.current?.focus();

        const triggerEl = triggerRef.current;

        return () =>
        {
            if (triggerEl instanceof HTMLElement)
            {
                triggerEl.focus();
            }
        };
    }, []);

    useEffect(() =>
    {
        function handleKeyDown(event: KeyboardEvent): void
        {
            if (event.key === "Escape")
            {
                onClose();

                return;
            }

            if (hasMultiple && event.key === "ArrowLeft")
            {
                setIndex((i) => (i - 1 + media.length) % media.length);
            }

            if (hasMultiple && event.key === "ArrowRight")
            {
                setIndex((i) => (i + 1) % media.length);
            }

            if (event.key === "Tab" && dialogRef.current)
            {
                const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));

                if (focusable.length === 0)
                {
                    return;
                }

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first)
                {
                    event.preventDefault();
                    last.focus();
                }
                else if (!event.shiftKey && document.activeElement === last)
                {
                    event.preventDefault();
                    first.focus();
                }
            }
        }

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () =>
        {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [hasMultiple, media.length, onClose]);

    function handleOverlayMouseDown(event: MouseEvent<HTMLDivElement>): void
    {
        if (event.target === event.currentTarget)
        {
            onClose();
        }
    }

    return createPortal(
        <div className={styles.overlay} onMouseDown={handleOverlayMouseDown}>
            <div
                className={styles.dialog}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-detail-title"
                ref={dialogRef}
                tabIndex={-1}
            >
                <header className={styles.header}>
                    <h2 id="project-detail-title">{project.title}</h2>
                    <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
                        <FiX aria-hidden="true" />
                    </button>
                </header>

                {current && (
                    <div className={styles.stage}>
                        <figure className={styles.figure}>
                            <img src={current.url} alt={current.caption ?? `${project.title} ${current.kind.toLowerCase()}`} />
                            <figcaption className={styles.caption}>
                                <span className={styles.kindBadge}>
                                    {current.kind === "Diagram" ? <FiGitBranch aria-hidden="true" /> : <FiImage aria-hidden="true" />}
                                    {current.kind}
                                </span>
                                {current.caption && <span>{current.caption}</span>}
                            </figcaption>
                        </figure>

                        {hasMultiple && (
                            <>
                                <button
                                    type="button"
                                    className={`${styles.nav} ${styles.navPrev}`}
                                    onClick={() => setIndex((i) => (i - 1 + media.length) % media.length)}
                                    aria-label="Previous image"
                                >
                                    <FiChevronLeft aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className={`${styles.nav} ${styles.navNext}`}
                                    onClick={() => setIndex((i) => (i + 1) % media.length)}
                                    aria-label="Next image"
                                >
                                    <FiChevronRight aria-hidden="true" />
                                </button>
                                <div className={styles.counter}>{index + 1} / {media.length}</div>
                            </>
                        )}
                    </div>
                )}

                {hasMultiple && (
                    <div className={styles.thumbs} role="tablist" aria-label="Project media">
                        {media.map((item, i) => (
                            <button
                                key={item.url}
                                type="button"
                                role="tab"
                                aria-selected={i === index}
                                className={`${styles.thumb} ${i === index ? styles.thumbActive : ""}`}
                                onClick={() => setIndex(i)}
                            >
                                <img src={item.url} alt="" />
                            </button>
                        ))}
                    </div>
                )}

                <p className={styles.description}>{project.description}</p>

                {project.skills.length > 0 && (
                    <SkillList>
                        {project.skills.map((skill) => (
                            <SkillTag key={skill} label={skill} />
                        ))}
                    </SkillList>
                )}

                {(project.liveUrl || project.repoUrl) && (
                    <div className={styles.links}>
                        {project.liveUrl && <LinkButton href={project.liveUrl} label="Live site" external variant="primary" />}
                        {project.repoUrl && <LinkButton href={project.repoUrl} label="Source" external />}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}
