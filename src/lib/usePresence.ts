import { useEffect, useState } from "react";

/** Stays true for a moment after `open` turns false, so an element can play its closing animation */
export function usePresence(open: boolean, closeMs: number) {
    const [kept, setKept] = useState(open);

    useEffect(() => {
        const timer = window.setTimeout(() => setKept(open), open ? 0 : closeMs);
        return () => window.clearTimeout(timer);
    }, [open, closeMs]);

    return open || kept;
}
