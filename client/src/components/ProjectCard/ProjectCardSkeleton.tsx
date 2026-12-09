import type { ReactElement } from "react";
import { SkeletonBlock, SkeletonGroup, SkeletonLine, SkeletonPill } from "../Skeleton/Skeleton";
import cardStyles from "./ProjectCard.module.css";
import styles from "./ProjectCardSkeleton.module.css";

// Mirrors ProjectCard's layout (cover, title, description, tags, links) so nothing shifts when
// real data replaces it. Widths vary per line so it reads as text rather than a grid of bars.
interface IProjectCardSkeletonProps
{
    // Turn on once projects have cover images (imageUrl), so the placeholder matches the real card
    withCover?: boolean;
}

export function ProjectCardSkeleton({ withCover = false }: IProjectCardSkeletonProps): ReactElement
{
    return (
        <div className={cardStyles.card}>
            {withCover && <SkeletonBlock className={styles.cover} />}

            <div className={cardStyles.body}>
                <div className={cardStyles.title}>
                    <SkeletonLine width="55%" />
                </div>

                {/* Four lines, matching the real description's line clamp */}
                <div className={styles.description}>
                    <SkeletonLine />
                    <SkeletonLine width="92%" />
                    <SkeletonLine width="96%" />
                    <SkeletonLine width="70%" />
                </div>

                <div className={styles.viewDetails}>
                    <SkeletonLine width={84} />
                </div>

                <div className={styles.tags}>
                    <SkeletonPill width={88} />
                    <SkeletonPill width={76} />
                    <SkeletonPill width={40} />
                    <SkeletonPill width={68} />
                    <SkeletonPill width={76} />
                </div>

                <div className={styles.links}>
                    <SkeletonLine width={60} />
                    <SkeletonLine width={48} />
                </div>
            </div>
        </div>
    );
}

interface IProjectCardSkeletonsProps
{
    count?: number;
}

// Drop-in for a grid's children while projects are loading
export function ProjectCardSkeletons({ count = 3 }: IProjectCardSkeletonsProps): ReactElement
{
    return (
        <SkeletonGroup label="Loading projects…">
            {Array.from({ length: count }, (_, i) => <ProjectCardSkeleton key={i} />)}
        </SkeletonGroup>
    );
}
