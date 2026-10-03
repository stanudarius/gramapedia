import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * A vertical deck of cards, one in view at a time, moved by scrolling or with the arrow keys.
 * The cards are the direct children of the element that receives `deckRef`.
 */
export function useCardDeck(cardCount: number, isShown: boolean) {
  const deckRef = useRef<HTMLDivElement>(null);
  // Where the current smooth scroll is heading; repeated key presses count from here.
  const targetIndex = useRef<number | null>(null);
  const [scrolledIndex, setScrolledIndex] = useState(0);
  const activeIndex = Math.min(scrolledIndex, Math.max(cardCount - 1, 0));

  const updateActiveIndex = useCallback(() => {
    const container = deckRef.current;
    if (!container || container.clientHeight === 0) return;

    let nextIndex = 0;
    for (let index = 1; index < cardCount; index++) {
      const card = container.children[index] as HTMLElement | undefined;
      if (!card || card.offsetTop > container.scrollTop + 2) break;
      nextIndex = index;
    }
    if (nextIndex === targetIndex.current) targetIndex.current = null;
    setScrolledIndex((currentIndex) => (currentIndex === nextIndex ? currentIndex : nextIndex));
  }, [cardCount]);

  const scrollToCard = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, cardCount - 1));
    const container = deckRef.current;
    const card = container?.children[nextIndex] as HTMLElement | undefined;
    if (!container || !card) return;

    targetIndex.current = nextIndex;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    container.scrollTo({ top: card.offsetTop, behavior });
  }, [cardCount]);

  useEffect(() => {
    const container = deckRef.current;
    if (!container) return;

    let animationFrame = 0;
    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        updateActiveIndex();
      });
    };

    const forgetTarget = () => {
      targetIndex.current = null;
    };
    const interruptions = ["scrollend", "wheel", "touchstart", "pointerdown"] as const;

    container.addEventListener("scroll", handleScroll, { passive: true });
    interruptions.forEach((name) => container.addEventListener(name, forgetTarget, { passive: true }));
    updateActiveIndex();

    return () => {
      container.removeEventListener("scroll", handleScroll);
      interruptions.forEach((name) => container.removeEventListener(name, forgetTarget));
      window.cancelAnimationFrame(animationFrame);
    };
  }, [isShown, updateActiveIndex]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const currentIndex = targetIndex.current ?? activeIndex;
    const destination = { ArrowRight: currentIndex + 1, ArrowLeft: currentIndex - 1, Home: 0, End: cardCount - 1 }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    scrollToCard(destination);
  };

  const reset = () => {
    targetIndex.current = null;
    setScrolledIndex(0);
    window.requestAnimationFrame(() => deckRef.current?.scrollTo({ top: 0, behavior: "auto" }));
  };

  return { deckRef, activeIndex, handleKeyDown, reset };
}
