import styles from "./Skeleton.module.css";

// Class for the container that replaces a skeleton: its children fade in with a short stagger.
// Kept out of Skeleton.tsx so that file only exports components (needed for fast refresh)
export const loadedInClass = styles.loadedIn;
