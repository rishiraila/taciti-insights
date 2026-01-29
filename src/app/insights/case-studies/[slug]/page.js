import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { caseStudyDetails } from "@/data/casestudies";
import CaseStudyClient from "./CaseStudyClient";
import "@/styles/casestudies.css";

const inter = Inter({ subsets: ["latin"] });

export default async function CaseStudyDetail({ params }) {
  const { slug } = await params;
  const data = caseStudyDetails.find(item => item.slug === slug);

  if (!data) return notFound();

  return (
    <div className={inter.className}>
      <CaseStudyClient data={data} />
    </div>
  );
}
