"use client";

import { useRef, useState } from "react";

/**
 * Shared carousel hook supporting horizontal CSS snap-scrolling on mobile/tablet
 * and index-based rotation on desktop editorial grids.
 */
export function useSnapCarousel(itemsCount: number) {
  const [offset, setOffset] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const isHorizontalTrack = () => {
    const el = trackRef.current;
    return Boolean(el && el.scrollWidth > el.clientWidth + 8);
  };

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el || itemsCount === 0) return;
    const bounded = (index + itemsCount) % itemsCount;
    const card = el.children[bounded] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    }
    setActiveSlide(bounded);
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || !isHorizontalTrack()) return;
    const children = Array.from(el.children) as HTMLElement[];
    let closestIdx = 0;
    let minDistance = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - el.offsetLeft - el.scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  const handlePrev = () => {
    if (itemsCount === 0) return;
    if (isHorizontalTrack()) {
      scrollToSlide(activeSlide - 1);
      return;
    }
    setOffset((prev) => (prev - 1 + itemsCount) % itemsCount);
  };

  const handleNext = () => {
    if (itemsCount === 0) return;
    if (isHorizontalTrack()) {
      scrollToSlide(activeSlide + 1);
      return;
    }
    setOffset((prev) => (prev + 1) % itemsCount);
  };

  return {
    trackRef,
    offset,
    activeSlide,
    scrollToSlide,
    handleTrackScroll,
    handlePrev,
    handleNext,
  };
}
