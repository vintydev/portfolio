import { useState } from "react";

// Returns true from the first render where `flag` is true, and stays true after `flag` turns
// false again. Used to remember that a skeleton was on screen, so the content replacing it can
// animate differently from content that was already there.
export function useLatchedFlag(flag: boolean): boolean
{
    const [hasLatched, setHasLatched] = useState(flag);

    // Adjusting state during render (not in an effect) is React's recommended pattern for state
    // derived from a changing prop: React re-renders immediately, before anything is painted
    if (flag && !hasLatched)
    {
        setHasLatched(true);
    }

    return hasLatched || flag;
}
