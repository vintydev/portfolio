import { useEffect, useState } from "react";
import { getProjects } from "../api/projects";
import { snapshot } from "../data/snapshot";
import type { IProject } from "../types/Project";

interface IUseProjectsResult
{
    projects: IProject[];
    isLoading: boolean;
    error: string | null;
}

// Build-time snapshot (see scripts/snapshot.mjs): rendered immediately, then replaced by the
// live response once it arrives
const INITIAL = snapshot.projects ?? [];
const HAS_SNAPSHOT = INITIAL.length > 0;

export function useProjects(): IUseProjectsResult
{
    const [projects, setProjects] = useState<IProject[]>(INITIAL);
    // Only "loading" (skeletons, cold-start notice) when there's no snapshot to show meanwhile
    const [isLoading, setIsLoading] = useState(!HAS_SNAPSHOT);
    const [error, setError] = useState<string | null>(null);

    useEffect(() =>
    {
        const controller = new AbortController();

        async function load(): Promise<void>
        {
            try
            {
                const data = await getProjects(controller.signal);
                setProjects(data);
            }
            catch
            {
                // With a snapshot on screen, a failed refresh isn't worth an error: keep showing it
                if (!controller.signal.aborted && !HAS_SNAPSHOT)
                {
                    setError("Unable to load projects.");
                }
            }
            finally
            {
                if (!controller.signal.aborted)
                {
                    setIsLoading(false);
                }
            }
        }

        load();

        return () => controller.abort();
    }, []);

    return { projects, isLoading, error };
}
