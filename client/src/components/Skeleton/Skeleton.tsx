import type { CSSProperties, ReactElement } from "react";
import styles from "./Skeleton.module.css";

interface IBoneProps
{
    width?: CSSProperties["width"];
    className?: string;
}

// A single line of placeholder text. Inherits font-size from its parent, so put it inside an
// element styled like the real text (e.g. the card's title class) to get matching height.
export function SkeletonLine({ width = "100%", className }: IBoneProps): ReactElement
{
    return <span className={`${styles.line} ${className ?? ""}`} style={{ width }} />;
}

// A tag-shaped placeholder sized like a SkillTag
export function SkeletonPill({ width = 64, className }: IBoneProps): ReactElement
{
    return <span className={`${styles.pill} ${className ?? ""}`} style={{ width }} />;
}

// A free-form block (images, avatars). Size it with className or the width prop.
export function SkeletonBlock({ width = "100%", className }: IBoneProps): ReactElement
{
    return <span className={`${styles.bone} ${className ?? ""}`} style={{ width }} />;
}

interface ISkeletonGroupProps
{
    label: string;
    children: ReactElement | ReactElement[];
}

// Wraps a set of skeletons: screen readers hear the label once, and skip the decorative bones.
// Pair it with aria-busy on the section that's loading.
export function SkeletonGroup({ label, children }: ISkeletonGroupProps): ReactElement
{
    return (
        <>
            <span className={styles.visuallyHidden} role="status">{label}</span>
            <div aria-hidden="true" style={{ display: "contents" }}>{children}</div>
        </>
    );
}

// Shown when loading runs long (the API waking from a cold start), so the wait reads as expected
// rather than broken. aria-hidden: the skeleton group already announces the loading state.
export function WakingNotice(): ReactElement
{
    return (
        <p className={styles.notice} aria-hidden="true">
            <span className={styles.noticeDot} />
            Waking up the server — this can take a few seconds.
        </p>
    );
}
