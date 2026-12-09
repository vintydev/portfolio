import type { IExperience } from "../types/Experience";
import type { IProject } from "../types/Project";

// Content captured from the API at build time by scripts/snapshot.mjs, so pages can render
// immediately while the live request is in flight. Site status is intentionally not included.
interface ISnapshot
{
    projects?: IProject[];
    experience?: IExperience[];
}

// import.meta.glob (rather than a plain import) so a missing snapshot.json, as in `npm run dev`
// or a fresh clone, quietly yields an empty snapshot instead of breaking the build
const files = import.meta.glob<ISnapshot>("./snapshot.json", { eager: true, import: "default" });

export const snapshot: ISnapshot = files["./snapshot.json"] ?? {};
