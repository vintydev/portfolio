import { useEffect, useState } from "react";

// Returns true only once "flag" has stayed true for "delay" ms, and false the moment it turns
// false. Used to hold back loading UI (skeletons) so a fast response never flashes it on screen,
// while a slow one (e.g. the API waking from a cold start) still shows it
export function useDelayedFlag(flag: boolean, delay: number): boolean
{
    const [hasElapsed, setHasElapsed] = useState(false);

    useEffect(() =>
    {
        if (!flag)
        {
            return;
        }

        const timeoutId = window.setTimeout(() => setHasElapsed(true), delay);

        return () =>
        {
            window.clearTimeout(timeoutId);
            setHasElapsed(false);
        };
    }, [flag, delay]);

    // "flag &&"" makes the drop to false immediate, without waiting for the effect cleanup render
    return flag && hasElapsed;
}
