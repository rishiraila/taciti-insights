import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { caseStudyDetails } from "@/data/casestudies";
import "@/styles/casestudies.css";

const inter = Inter({ subsets: ["latin"] });

export default async function CaseStudyDetail({ params }) {
  // ✅ REQUIRED IN NEXT.JS APP ROUTER
  const { slug } = await params;

  const data = caseStudyDetails.find(
    (item) => item.slug === slug
  );

  if (!data) return notFound();

  return (
    <div className={inter.className}>

      {/* HERO */}
      <section className="cs-detail-hero">
        <div>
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
        <aside className="toc">
          <h3>Table of content</h3>
          <ul>
            {data.toc.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </aside>

        <main>
          {data.content.map((section, i) => (
            <section key={i} id={section.heading.toLowerCase().replace(/\s+/g, '-')}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </main>
      </section>

    </div>
  );
}
