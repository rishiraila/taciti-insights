"use client";

import { useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { caseStudyDetails } from "@/data/casestudies";
import "@/styles/casestudies.css";

const inter = Inter({ subsets: ["latin"] });

export default function CaseStudiesPage() {
  const [search, setSearch] = useState("");

  const filtered = caseStudyDetails.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={inter.className}>
      {/* HERO */}
      <section className="cs-hero">
        <span>OUR CASE STUDIES</span>
        <h1>Case Studies That Show Our Expertise</h1>
        <p>
          We apply the Tenthpin approach to every project because it succeeds
          every time.
        </p>
        <div className="cs-hero-shape" />
      </section>

      {/* LIST */}
      <section className="cs-list">
        <div className="cs-header">
          <h2>Take a look at our success stories:</h2>
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="cs-grid">
          {filtered.map(item => (
            <Link
              key={item.slug}
              href={`/insights/case-studies/${item.slug}`}
              className="cs-card"
            >
              <div className="cs-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="cs-tags">{item.tags}</div>
              <h3>{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
