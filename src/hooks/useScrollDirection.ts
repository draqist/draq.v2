import { useLenis } from "lenis/react";
import { useCallback, useRef, useState } from "react";

export function useScrollDirection() {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const lastScrollY = useRef(0);
  const directionRef = useRef(direction);

  // Keep the ref in sync with state
  directionRef.current = direction;

  useLenis(
    useCallback(({ scroll }: { scroll: number }) => {
      // Ignore small scroll movements (bounce/elasticity)
      if (Math.abs(scroll - lastScrollY.current) < 5) return;

      const newDirection = scroll > lastScrollY.current ? "down" : "up";

      // Only update state if direction changes to prevent re-renders
      if (newDirection !== directionRef.current) {
        setDirection(newDirection);
      }

      lastScrollY.current = scroll;
    }, [])
  );

  return direction;
}