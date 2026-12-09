import { useEffect, useState } from "react";
import { getExperience } from "../api/experience";
import { snapshot } from "../data/snapshot";
import type { IExperience } from "../types/Experience";

interface IUseExperienceResult
{
    experience: IExperience[];
    isLoading: boolean;
    error: string | null;
}

// Build-time snapshot (see scripts/snapshot.mjs): rendered immediately, then replaced by the
// live response once it arrives
const INITIAL = snapshot.experience ?? [];
const HAS_SNAPSHOT = INITIAL.length > 0;

export function useExperience(): IUseExperienceResult
{
    const [experience, setExperience] = useState<IExperience[]>(INITIAL);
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
                const data = await getExperience(controller.signal);
                setExperience(data);
            }
            catch
            {
                // With a snapshot on screen, a failed refresh isn't worth an error: keep showing it
                if (!controller.signal.aborted && !HAS_SNAPSHOT)
                {
                    setError("Unable to load experience.");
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

    return { experience, isLoading, error };
}
