import { useEffect, useRef } from "react";
import { gsap, initGsap } from "../motion/gsap.config";

/**
 * Runs a GSAP context setup with automatic cleanup on unmount.
 * Skips when reduced motion is preferred.
 */
export function useGsapContext(setup, deps = [], reduceMotion = false) {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (reduceMotion || !scopeRef.current) return undefined;

    initGsap();
    const ctx = gsap.context(() => setup(gsap), scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, ...deps]);

  return scopeRef;
}
