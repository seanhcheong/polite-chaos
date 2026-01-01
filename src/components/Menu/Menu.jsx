"use client";
import "./Menu.css";
import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useViewTransition } from "@/hooks/useViewTransition";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

const Menu = ({ pageRef }) => {
  const isMenuStatic = true;
  const navToggleRef = useRef(null);
  const menuOverlayRef = useRef(null);
  const menuImageRef = useRef(null);
  const menuLinksWrapperRef = useRef(null);
  const linkHighlighterRef = useRef(null);
  const menuLinksRef = useRef([]);
  const menuLinkContainersRef = useRef([]);
  const openLabelRef = useRef(null);
  const closeLabelRef = useRef(null);
  const menuColsRef = useRef([]);

  const splitTextInstances = useRef([]);
  const menuColSplitTextInstances = useRef([]);

  const [isMenuOpen, setIsMenuOpen] = useState(isMenuStatic);
  const [isMenuAnimating, setIsMenuAnimating] = useState(false);

  const lenis = useLenis();

  const { navigateWithTransition } = useViewTransition();

  const menuItems = [
    { label: "Home", route: "/" },
    { label: "Cards", route: "/work" },
    { label: "Method", route: "/studio" },
    { label: "Stories", route: "/stories" },
    { label: "Contact", route: "/contact" },
  ];

  const currentX = useRef(0);
  const targetX = useRef(0);
  const lerpFactor = 0.05;

  const currentHighlighterX = useRef(0);
  const targetHighlighterX = useRef(0);
  const currentHighlighterWidth = useRef(0);
  const targetHighlighterWidth = useRef(0);

  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (isMenuStatic) return;
    if (isMenuOpen) return;

    const menuCols = menuColsRef.current;
    if (!menuCols || menuCols.length === 0) return;

    menuColSplitTextInstances.current.forEach((split) => split.revert());
    menuColSplitTextInstances.current = [];

    menuCols.forEach((col) => {
      if (!col) return;

      const elements = col.querySelectorAll("p, a");

      elements.forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
        });

        menuColSplitTextInstances.current.push(split);

        gsap.set(split.lines, { y: "120%" });
      });
    });
  }, [isMenuOpen]);

  useGSAP(
    () => {
      if (isMenuStatic) return;
      const menuLinks = menuLinksRef.current;
      const menuOverlay = menuOverlayRef.current;
      const menuLinksWrapper = menuLinksWrapperRef.current;
      const linkHighlighter = linkHighlighterRef.current;
      const menuImage = menuImageRef.current;
      const container = pageRef.current;
      const menuLinkContainers = menuLinkContainersRef.current;

      splitTextInstances.current.forEach((split) => split.revert());
      splitTextInstances.current = [];

      menuLinks.forEach((link) => {
        if (!link) return;

        const chars = link.querySelectorAll("span");
        chars.forEach((char, charIndex) => {
          const split = new SplitText(char, { type: "chars" });
          splitTextInstances.current.push(split);
          split.chars.forEach((char) => {
            char.classList.add("char");
          });
          if (charIndex === 1) {
            gsap.set(split.chars, { y: "120%" });
          }
        });
      });

      gsap.set(menuOverlay, {
        clipPath: "inset(50% 50% 50% 50% round 1rem)",
      });
      gsap.set(menuImage, { y: 20, scale: 0.7, rotate: -4, opacity: 0 });
      gsap.set(menuLinks, { y: "120%", opacity: 0 });
      gsap.set(linkHighlighter, { y: "120%", opacity: 0 });

      const defaultLinkText = menuLinksWrapper.querySelector(
        ".menu-link:first-child a span"
      );
      if (defaultLinkText) {
        const linkWidth = defaultLinkText.offsetWidth;
        linkHighlighter.style.width = linkWidth + "px";
        currentHighlighterWidth.current = linkWidth;
        targetHighlighterWidth.current = linkWidth;

        const defaultLinkTextElement = menuLinksWrapper.querySelector(
          ".menu-link:first-child"
        );
        const linkRect = defaultLinkTextElement.getBoundingClientRect();
        const menuWrapperRect = menuLinksWrapper.getBoundingClientRect();
        const initialX = linkRect.left - menuWrapperRect.left;
        currentHighlighterX.current = initialX;
        targetHighlighterX.current = initialX;
      }

      const handleMouseMove = (e) => {
        if (window.innerWidth < 1000) return;

        const mouseX = e.clientX;
        const viewportWidth = window.innerWidth;
        const menuLinksWrapperWidth = menuLinksWrapper.offsetWidth;

        const maxMoveLeft = 0;
        const maxMoveRight = viewportWidth - menuLinksWrapperWidth;

        const sensitivityRange = viewportWidth * 0.5;
        const startX = (viewportWidth - sensitivityRange) / 2;
        const endX = startX + sensitivityRange;

        let mousePercentage;
        if (mouseX <= startX) {
          mousePercentage = 0;
        } else if (mouseX >= endX) {
          mousePercentage = 1;
        } else {
          mousePercentage = (mouseX - startX) / sensitivityRange;
        }

        targetX.current =
          maxMoveLeft + mousePercentage * (maxMoveRight - maxMoveLeft);
      };

      menuLinkContainers.forEach((link) => {
        if (!link) return;

        const handleMouseEnter = () => {
          if (window.innerWidth < 1000) return;

          const linkCopy = link.querySelectorAll("a span");
          if (!linkCopy || linkCopy.length < 2) return;

          const visibleCopy = linkCopy[0];
          const animatedCopy = linkCopy[1];

          const visibleChars = visibleCopy.querySelectorAll(".char");
          gsap.to(visibleChars, {
            y: "-130%",
            stagger: 0.04,
            duration: 0.4,
            ease: "power3.inOut",
          });

          const animatedChars = animatedCopy.querySelectorAll(".char");
          gsap.to(animatedChars, {
            y: "0%",
            stagger: 0.04,
            duration: 0.4,
            ease: "power3.inOut",
          });

          const linkRect = link.getBoundingClientRect();
          const menuWrapperRect = menuLinksWrapper.getBoundingClientRect();

          targetHighlighterX.current = linkRect.left - menuWrapperRect.left;

          const linkCopyElement = link.querySelector("a span");
          targetHighlighterWidth.current = linkCopyElement
            ? linkCopyElement.offsetWidth
            : link.offsetWidth;
        };

        const handleMouseLeave = () => {
          if (window.innerWidth < 1000) return;

          const linkCopy = link.querySelectorAll("a span");
          if (!linkCopy || linkCopy.length < 2) return;

          const visibleCopy = linkCopy[0];
          const animatedCopy = linkCopy[1];

          const animatedChars = animatedCopy.querySelectorAll(".char");
          gsap.to(animatedChars, {
            y: "130%",
            stagger: 0.04,
            duration: 0.4,
            ease: "power3.inOut",
          });

          const visibleChars = visibleCopy.querySelectorAll(".char");
          gsap.to(visibleChars, {
            y: "0%",
            stagger: 0.04,
            duration: 0.4,
            ease: "power3.inOut",
          });
        };

        link.addEventListener("mouseenter", handleMouseEnter);
        link.addEventListener("mouseleave", handleMouseLeave);

        link._mouseEnterHandler = handleMouseEnter;
        link._mouseLeaveHandler = handleMouseLeave;
      });

      const handleMenuLinksWrapperMouseLeave = () => {
        const defaultLinkText = menuLinksWrapper.querySelector(
          ".menu-link:first-child"
        );
        if (!defaultLinkText) return;

        const defaultLinkTextSpan = defaultLinkText.querySelector("a span");
        if (!defaultLinkTextSpan) return;

        const linkRect = defaultLinkText.getBoundingClientRect();
        const menuWrapperRect = menuLinksWrapper.getBoundingClientRect();

        targetHighlighterX.current = linkRect.left - menuWrapperRect.left;
        targetHighlighterWidth.current = defaultLinkTextSpan.offsetWidth;
      };

      menuOverlay.addEventListener("mousemove", handleMouseMove);
      menuLinksWrapper.addEventListener(
        "mouseleave",
        handleMenuLinksWrapperMouseLeave
      );

      const animate = () => {
        currentX.current += (targetX.current - currentX.current) * lerpFactor;
        currentHighlighterX.current +=
          (targetHighlighterX.current - currentHighlighterX.current) *
          lerpFactor;
        currentHighlighterWidth.current +=
          (targetHighlighterWidth.current - currentHighlighterWidth.current) *
          lerpFactor;

        gsap.to(menuLinksWrapper, {
          x: currentX.current,
          duration: 0.3,
          ease: "power4.out",
        });

        gsap.to(linkHighlighter, {
          x: currentHighlighterX.current,
          width: currentHighlighterWidth.current,
          duration: 0.3,
          ease: "power4.out",
        });

        animationFrameRef.current = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        menuOverlay.removeEventListener("mousemove", handleMouseMove);
        menuLinksWrapper.removeEventListener(
          "mouseleave",
          handleMenuLinksWrapperMouseLeave
        );

        menuLinkContainers.forEach((link) => {
          if (!link) return;
          const mouseEnterHandler = link._mouseEnterHandler;
          const mouseLeaveHandler = link._mouseLeaveHandler;
          if (mouseEnterHandler)
            link.removeEventListener("mouseenter", mouseEnterHandler);
          if (mouseLeaveHandler)
            link.removeEventListener("mouseleave", mouseLeaveHandler);
        });

        splitTextInstances.current.forEach((split) => {
          if (split && split.revert) split.revert();
        });
        splitTextInstances.current = [];
      };
    },
    { scope: menuOverlayRef }
  );

  useEffect(() => {
    if (!lenis) return;
    if (isMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, isMenuOpen]);

  const toggleMenu = () => {
    if (isMenuStatic) return;
    if (isMenuAnimating) return;
    setIsMenuAnimating(true);

    const container = pageRef.current;
    const menuOverlay = menuOverlayRef.current;
    const menuImage = menuImageRef.current;
    const menuLinks = menuLinksRef.current;
    const linkHighlighter = linkHighlighterRef.current;
    const menuLinksWrapper = menuLinksWrapperRef.current;
    const openLabel = openLabelRef.current;
    const closeLabel = closeLabelRef.current;
    const menuCols = menuColsRef.current;

    if (!isMenuOpen) {
      gsap.to(openLabel, {
        y: "-100%",
        duration: 0.9,
        ease: "expo.out",
      });

      gsap.to(closeLabel, {
        y: "-100%",
        duration: 0.9,
        ease: "expo.out",
      });

      gsap.to(menuOverlay, {
        clipPath: "inset(0% 0% 0% 0% round 0rem)",
        duration: 1.1,
        ease: "expo.out",
        onComplete: () => {
          gsap.set(".menu-link", { overflow: "visible" });

          setIsMenuOpen(true);
          setIsMenuAnimating(false);
        },
      });

      gsap.to(menuImage, {
        scale: 1,
        rotate: 0,
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "expo.out",
      });

      gsap.to(menuLinks, {
        y: "0%",
        opacity: 1,
        duration: 1.1,
        stagger: 0.08,
        delay: 0.15,
        ease: "expo.out",
      });

      gsap.to(linkHighlighter, {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        delay: 0.8,
        ease: "expo.out",
      });

      menuCols.forEach((col) => {
        if (!col) return;

        const splitLines = col.querySelectorAll(".split-line");

        gsap.to(splitLines, {
          y: "0%",
          duration: 0.9,
          stagger: 0.04,
          delay: 0.35,
          ease: "expo.out",
        });
      });
    } else {
      gsap.to(openLabel, {
        y: "0%",
        duration: 0.8,
        ease: "expo.out",
      });

      gsap.to(closeLabel, {
        y: "0%",
        duration: 0.8,
        ease: "expo.out",
      });

      gsap.to(menuImage, {
        y: -20,
        scale: 0.8,
        rotate: 4,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
      });

      menuCols.forEach((col) => {
        if (!col) return;

        const splitLines = col.querySelectorAll(".split-line");

        gsap.to(splitLines, {
          y: "120%",
          duration: 0.7,
          stagger: 0,
          ease: "expo.out",
        });
      });

      gsap.to(menuOverlay, {
        clipPath: "inset(50% 50% 50% 50% round 1rem)",
        duration: 0.95,
        ease: "expo.out",
        onComplete: () => {
          gsap.set(menuOverlay, {
            clipPath: "inset(50% 50% 50% 50% round 1rem)",
          });
          gsap.set(menuLinks, { y: "120%", opacity: 0 });
          gsap.set(linkHighlighter, { y: "120%", opacity: 0 });
          gsap.set(menuImage, {
            y: 20,
            scale: 0.7,
            rotate: -4,
            opacity: 0,
          });
          gsap.set(".menu-link", { overflow: "hidden" });

          menuCols.forEach((col) => {
            if (!col) return;
            const splitLines = col.querySelectorAll(".split-line");
            gsap.set(splitLines, { y: "120%" });
          });

          gsap.set(menuLinksWrapper, { x: 0 });
          currentX.current = 0;
          targetX.current = 0;

          setIsMenuOpen(false);
          setIsMenuAnimating(false);
        },
      });
    }
  };

  return (
    <>
      <nav>
        <div className="nav-logo">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              const currentPath = window.location.pathname;
              if (currentPath === "/") {
                if (isMenuOpen && !isMenuAnimating) {
                  toggleMenu();
                }
                if (lenis) {
                  lenis.scrollTo(0, { immediate: true });
                } else {
                  window.scrollTo({ top: 0, behavior: "auto" });
                }
                ScrollTrigger.refresh(true);
                window.__homeReplay = true;
                window.dispatchEvent(new Event("home-replay"));
                setTimeout(() => {
                  window.__homeReplay = false;
                }, 800);
                return;
              }
              navigateWithTransition("/", isMenuOpen ? toggleMenu : null);
            }}
          >
            <div className="nav-toggle-wrapper nav-home-wrapper">
              <p className="open-label">Home</p>
              <p className="close-label">Home</p>
            </div>
          </a>
        </div>

        {isMenuStatic ? (
          <div className="nav-links nav-links-vertical">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.route}
                className="nav-link-item"
                onClick={(e) => {
                  e.preventDefault();
                  if (item.route === "/") {
                    if (window.location.pathname !== "/") {
                      navigateWithTransition("/", isMenuOpen ? toggleMenu : null);
                      return;
                    }
                    if (isMenuOpen && !isMenuAnimating) {
                      toggleMenu();
                    }
                    if (lenis) {
                      lenis.scrollTo(0, { immediate: true });
                    } else {
                      window.scrollTo({ top: 0, behavior: "auto" });
                    }
                    ScrollTrigger.refresh(true);
                    window.__homeReplay = true;
                    window.dispatchEvent(new Event("home-replay"));
                    setTimeout(() => {
                      window.__homeReplay = false;
                    }, 800);
                    return;
                  }
                  navigateWithTransition(item.route);
                }}
              >
                <span>{item.label}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="nav-toggle" ref={navToggleRef} onClick={toggleMenu}>
            <div className="nav-toggle-wrapper">
              <p ref={openLabelRef} className="open-label">
                Menu
              </p>

              <p ref={closeLabelRef} className="close-label">
                Close
              </p>
            </div>
          </div>
        )}
      </nav>

      {!isMenuStatic && (
        <div className="menu-overlay" ref={menuOverlayRef}>
        <div className="menu-content">
          <div
            className="menu-col"
            ref={(el) => {
              menuColsRef.current[0] = el;
            }}
          >
            <div className="menu-content-group">
              <p>&copy; Card Compass</p>
              <p>Remote Analysis Desk</p>
              <p>North America</p>
            </div>

            <div className="menu-content-group">
              <p>Edition</p>
              <p>Card Index 2025</p>
            </div>

            <div className="menu-content-group">
              <p>Say Hello</p>
              <p>hello@cardcompass.com</p>
            </div>

            <div className="menu-content-group">
              <p>Hotline</p>
              <p>+1 (212) 555-0135</p>
            </div>
          </div>
          <div
            className="menu-col"
            ref={(el) => {
              menuColsRef.current[1] = el;
            }}
          >
            <div className="menu-content-group">
              <p>Field Log</p>

              <a href="https://www.instagram.com/cardcompass" target="_blank">
                Insights
              </a>

              <a href="https://www.youtube.com/@cardcompass" target="_blank">
                Video Guides
              </a>
            </div>

            <div className="menu-content-group">
              <p>Language</p>
              <p>Plain English</p>
            </div>

            <div className="menu-content-group">
              <p>Credits</p>
              <p>Powered by Card Compass</p>
              <p>Edition 2025</p>
            </div>
          </div>
        </div>

        <div className="menu-img">
          <img ref={menuImageRef} src="/menu/menu_img.svg" alt="" />
        </div>

        <div className="menu-links-wrapper" ref={menuLinksWrapperRef}>
          {menuItems.map((item, index) => (
            <div
              key={item.label}
              className="menu-link"
              ref={(el) => {
                menuLinkContainersRef.current[index] = el;
              }}
              onClick={(e) => {
                e.preventDefault();
                const currentPath = window.location.pathname;
                if (currentPath === item.route) {
                  if (isMenuOpen) {
                    toggleMenu();
                  }
                  return;
                }
                navigateWithTransition(
                  item.route,
                  isMenuOpen ? toggleMenu : null
                );
              }}
            >
              <a
                href={item.route}
                ref={(el) => {
                  menuLinksRef.current[index] = el;
                }}
              >
                <span>{item.label}</span>
                <span>{item.label}</span>
              </a>
            </div>
          ))}

          <div className="link-highlighter" ref={linkHighlighterRef}></div>
        </div>
      </div>
      )}
    </>
  );
};

export default Menu;
