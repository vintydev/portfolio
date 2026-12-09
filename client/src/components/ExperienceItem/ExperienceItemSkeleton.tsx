import type { ReactElement } from "react";
import { SkeletonBlock, SkeletonGroup, SkeletonLine, SkeletonPill } from "../Skeleton/Skeleton";
import itemStyles from "./ExperienceItem.module.css";
import styles from "./ExperienceItemSkeleton.module.css";

interface IExperienceItemSkeletonProps
{
    // Entries are shown with a logo today; turn off to show the small timeline dot instead
    withLogo?: boolean;
    summaryLines?: number;
    highlights?: number;
    skillGroups?: number;
}

// Widths cycle through these so stacked lines read as text rather than a grid of bars
const LINE_WIDTHS = ["100%", "94%", "72%", "88%"];
const PILL_WIDTHS = [72, 56, 88, 64];

// Mirrors ExperienceItem's layout (marker rail, date, organisation, role, summary, highlights,
// skill groups) and reuses its classes, so the placeholder stays in step with the real row.
export function ExperienceItemSkeleton({
    withLogo = true,
    summaryLines = 0,
    highlights = 0,
    skillGroups = 2
}: IExperienceItemSkeletonProps): ReactElement
{
    return (
        <div className={itemStyles.item}>
            <div className={itemStyles.markerSlot}>
                {withLogo
                    ? <span className={`${itemStyles.logo} ${styles.logo}`}><SkeletonBlock className={styles.logoFill} /></span>
                    : <span className={itemStyles.marker} />}
            </div>

            <div className={`${itemStyles.content} ${styles.content}`}>
                <div className={itemStyles.dateRange}>
                    <SkeletonLine width={140} />
                </div>
                <div className={itemStyles.organisation}>
                    <SkeletonLine width="40%" />
                </div>
                <div className={itemStyles.role}>
                    <SkeletonLine width={220} />
                </div>

                {summaryLines > 0 && (
                    <div className={`${itemStyles.summary} ${styles.fullWidth}`}>
                        {Array.from({ length: summaryLines }, (_, i) => (
                            <SkeletonLine key={i} width={i === summaryLines - 1 ? "60%" : LINE_WIDTHS[i % 2]} />
                        ))}
                    </div>
                )}

                {/* Two lines per highlight: most real bullets wrap once */}
                {highlights > 0 && (
                    <div className={`${itemStyles.highlights} ${styles.fullWidth}`}>
                        {Array.from({ length: highlights }, (_, i) => (
                            <div key={i}>
                                <SkeletonLine />
                                <SkeletonLine width={LINE_WIDTHS[(i + 2) % LINE_WIDTHS.length]} />
                            </div>
                        ))}
                    </div>
                )}

                {skillGroups > 0 && (
                    <div className={itemStyles.skillGroups}>
                        {Array.from({ length: skillGroups }, (_, i) => (
                            <div key={i} className={itemStyles.skillGroup}>
                                <span className={itemStyles.skillCategory}>
                                    <SkeletonLine width={64} />
                                </span>
                                {PILL_WIDTHS.slice(0, 2 + (i % 3)).map((width, j) => (
                                    <SkeletonPill key={j} width={width} />
                                ))}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

interface IExperienceItemSkeletonsProps extends IExperienceItemSkeletonProps
{
    count?: number;
    label: string;
}

// Drop-in for a timeline's children while experience is loading
export function ExperienceItemSkeletons({ count = 1, label, ...itemProps }: IExperienceItemSkeletonsProps): ReactElement
{
    return (
        <SkeletonGroup label={label}>
            {Array.from({ length: count }, (_, i) => <ExperienceItemSkeleton key={i} {...itemProps} />)}
        </SkeletonGroup>
    );
}
