"use client";

import { useEffect, useState } from "react";

export default function CaseStudyClient({ data }) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const toc = document.querySelector(".toc");
    const hero = document.querySelector(".cs-detail-hero");

    if (!toc || !hero) return;

    const onScroll = () => {
      const triggerPoint = hero.offsetHeight - 100;

      if (window.scrollY > triggerPoint) {
        toc.classList.add("is-centered");
      } else {
        toc.classList.remove("is-centered");
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // run once on load

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ACTIVE SECTION TRACKING */
  useEffect(() => {
    const sections = document.querySelectorAll(".cs-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="cs-detail-hero">
        <div className="cs-hero-text">
          <div className="meta">
            👤 {data.author} &nbsp; | &nbsp; {data.tags}
          </div>
          <h1>{data.title}</h1>
        </div>

        <div className="detail-image">
          <img src={data.image} alt={data.title} />
        </div>
      </section>

      {/* CONTENT */}
      <section className="cs-detail-content">
        {/* TOC */}
        <aside className="toc">
          <h3>Table of content</h3>
          <ul>
            {data.toc.map((item, i) => {
              const id = item.toLowerCase().replace(/\s+/g, "-");
              return (
                <li key={i}>
                  <a
                    href={`#${id}`}
                    className={activeId === id ? "active" : ""}
                  >
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* MAIN CONTENT */}
        <main className="cs-content">
          {data.content.map((section, i) => {
            const id = section.heading.toLowerCase().replace(/\s+/g, "-");
            return (
              <section key={i} id={id} className="cs-section">
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </section>
            );
          })}
        </main>
      </section>
    </>
  );
}
