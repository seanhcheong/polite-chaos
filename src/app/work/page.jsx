"use client";
import "./work.css";
import { useRef, useMemo } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useViewTransition } from "@/hooks/useViewTransition";

gsap.registerPlugin(useGSAP);

const Page = () => {
  const { navigateWithTransition } = useViewTransition();

  const workPageContainer = useRef(null);

  const workItems = useMemo(
    () => [
      {
        index: "01",
        name: "Everyday Cash Back",
        href: "/sample-project",
        variant: "variant-1",
        images: [
          "/work/work_1_1.svg",
          "/work/work_1_2.svg",
          "/work/work_1_3.svg",
        ],
      },
      {
        index: "02",
        name: "Travel Miles",
        href: "/sample-project",
        variant: "variant-2",
        images: [
          "/work/work_2_1.svg",
          "/work/work_2_2.svg",
          "/work/work_2_3.svg",
        ],
      },
      {
        index: "03",
        name: "Low APR Essentials",
        href: "/sample-project",
        variant: "variant-2",
        images: [
          "/work/work_3_1.svg",
          "/work/work_3_2.svg",
          "/work/work_3_3.svg",
        ],
      },
      {
        index: "04",
        name: "Balance Transfer",
        href: "/sample-project",
        variant: "variant-3",
        images: [
          "/work/work_4_1.svg",
          "/work/work_4_2.svg",
          "/work/work_4_3.svg",
        ],
      },
      {
        index: "05",
        name: "Business Builder",
        href: "/sample-project",
        variant: "variant-1",
        images: [
          "/work/work_5_1.svg",
          "/work/work_5_2.svg",
          "/work/work_5_3.svg",
        ],
      },
      {
        index: "06",
        name: "Student Starter",
        href: "/sample-project",
        variant: "variant-2",
        images: [
          "/work/work_6_1.svg",
          "/work/work_6_2.svg",
          "/work/work_6_3.svg",
        ],
      },
    ],
    []
  );

  useGSAP(
    () => {
      const q = gsap.utils.selector(workPageContainer);
      const folders = q(".folder");
      const folderWrappers = q(".folder-wrapper");

      let isMobile = window.innerWidth < 1000;

      const setInitialPositions = () => {
        gsap.set(folderWrappers, { y: isMobile ? 0 : 25 });
      };

      const mouseEnterHandlers = new Map();
      const mouseLeaveHandlers = new Map();

      folders.forEach((folder, index) => {
        const previewImages = folder.querySelectorAll(".folder-preview-img");

        const onEnter = () => {
          if (isMobile) return;

          folders.forEach((siblingFolder) => {
            if (siblingFolder !== folder) {
              siblingFolder.classList.add("disabled");
            }
          });

          gsap.to(folderWrappers[index], {
            y: 0,
            duration: 0.25,
            ease: "back.out(1.7)",
          });

          previewImages.forEach((img, imgIndex) => {
            let rotation;
            if (imgIndex === 0) {
              rotation = gsap.utils.random(-8, -4);
            } else if (imgIndex === 1) {
              rotation = gsap.utils.random(-3, 3);
            } else {
              rotation = gsap.utils.random(4, 8);
            }

            gsap.to(img, {
              y: "-85%",
              x: gsap.utils.random(-8, 8),
              rotation,
              scale: 1.06,
              duration: 0.35,
              ease: "expo.out",
              delay: imgIndex * 0.025,
              overwrite: "auto",
            });
          });
        };

        const onLeave = () => {
          if (isMobile) return;

          folders.forEach((siblingFolder) => {
            siblingFolder.classList.remove("disabled");
          });

          gsap.to(folderWrappers[index], {
            y: 25,
            duration: 0.25,
            ease: "back.out(1.7)",
          });

          previewImages.forEach((img, imgIndex) => {
            gsap.to(img, {
              y: "0%",
              x: 0,
              rotation: 0,
              scale: 1,
              duration: 0.3,
              ease: "expo.out",
              delay: imgIndex * 0.05,
              overwrite: "auto",
            });
          });
        };

        mouseEnterHandlers.set(folder, onEnter);
        mouseLeaveHandlers.set(folder, onLeave);
        folder.addEventListener("mouseenter", onEnter);
        folder.addEventListener("mouseleave", onLeave);
      });

      const handleResize = () => {
        const currentBreakpoint = window.innerWidth < 1000;
        if (currentBreakpoint !== isMobile) {
          isMobile = currentBreakpoint;
          setInitialPositions();

          folders.forEach((folder) => {
            folder.classList.remove("disabled");
          });
          const allPreviewImages = q(".folder-preview-img");
          gsap.set(allPreviewImages, { y: "0%", x: 0, rotation: 0, scale: 1 });
        }
      };

      window.addEventListener("resize", handleResize);
      setInitialPositions();

      return () => {
        window.removeEventListener("resize", handleResize);
        folders.forEach((folder) => {
          const onEnter = mouseEnterHandlers.get(folder);
          const onLeave = mouseLeaveHandlers.get(folder);
          if (onEnter) folder.removeEventListener("mouseenter", onEnter);
          if (onLeave) folder.removeEventListener("mouseleave", onLeave);
        });
      };
    },
    { scope: workPageContainer }
  );

  return (
    <>
      <section className="folders" ref={workPageContainer}>
        {[0, 1, 2].map((rowIndex) => (
          <div className="row" key={`row-${rowIndex}`}>
            {workItems.slice(rowIndex * 2, rowIndex * 2 + 2).map((item) => (
              <a
                key={item.index}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(item.href);
                }}
              >
                <div className={`folder ${item.variant}`}>
                  <div className="folder-preview">
                    {item.images.map((src, i) => (
                      <div
                        className="folder-preview-img"
                        key={`${item.index}-img-${i}`}
                      >
                        <img src={src} alt={`Preview ${i + 1}`} />
                      </div>
                    ))}
                  </div>
                  <div className="folder-wrapper">
                    <div className="folder-index">
                      <p>{item.index}</p>
                    </div>
                    <div className="folder-name">
                      <h1>{item.name}</h1>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ))}
      </section>
    </>
  );
};

export default Page;
