"use client";
import { useTransitionRouter } from "next-view-transitions";

export const useViewTransition = () => {
  const router = useTransitionRouter();

  const navigateWithTransition = (href, onRouteChange, options = {}) => {
    const currentPath = window.location.pathname;
    if (currentPath === href) {
      return;
    }
    router.push(href);
    if (onRouteChange) {
      onRouteChange();
    }
  };

  return { navigateWithTransition, router };
};
