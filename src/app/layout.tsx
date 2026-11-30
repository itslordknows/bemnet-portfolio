import type { Metadata } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import React from "react";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Bemnet Wondimagegnehu Mersha | Control Engineer & AI Researcher",
  description:
    "Official academic portfolio of Dr. Bemnet Wondimagegnehu Mersha, Control Engineer & AI Researcher. Multisensory Fusion · Trustworthy AI · Aerospace Systems.",
  keywords: [
    "Bemnet Wondimagegnehu Mersha",
    "Dr. Bemnet Mersha",
    "Control Engineer & AI Researcher",
    "Multisensory Fusion",
    "Trustworthy AI",
    "Aerospace Systems",
    "Beijing Institute of Technology",
    "Physics-Informed Machine Learning",
    "Sensor Fault Detection and Accommodation",
    "Angle of Attack Sensor Faults",
    "Kalman Filtering",
    "Agentic RAG",
    "School of Automation BIT",
    "Control Science and Engineering",
  ],
  authors: [{ name: "Dr. Bemnet Wondimagegnehu Mersha" }],
  creator: "Dr. Bemnet Wondimagegnehu Mersha",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://orcid.org/0000-0002-1000-8984",
    title: "Dr. Bemnet Wondimagegnehu Mersha — Control Engineer & AI Researcher",
    description:
      "Control Engineer & AI Researcher. Multisensory Fusion · Trustworthy AI · Aerospace Systems.",
    siteName: "Dr. Bemnet Wondimagegnehu Mersha Academic Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Dr. Bemnet Wondimagegnehu Mersha | Control Engineer & AI Researcher",
    description:
      "Control Engineer & AI Researcher specializing in multisensory fusion, trustworthy AI, and aerospace systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dr. Bemnet Wondimagegnehu Mersha",
    alternateName: ["Bemnet W. Mersha", "Bemnet Mersha"],
    jobTitle: "Control Engineer & AI Researcher",
    email: "bemgett@gmail.com",
    description:
      "Control Engineer & AI Researcher. Multisensory Fusion · Trustworthy AI · Aerospace Systems.",
    worksFor: {
      "@type": "CollegeOrUniversity",
      name: "Beijing Institute of Technology",
      department: "School of Automation",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Beijing",
        addressCountry: "CN",
      },
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Beijing Institute of Technology",
      },
      {
        "@type": "EducationalOrganization",
        name: "Quantic School of Business and Technology",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Addis Ababa University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Mekelle University",
      },
    ],
    sameAs: [
      "https://orcid.org/0000-0002-1000-8984",
      "https://scholar.google.com/citations?user=0djAtWkAAAAJ",
      "https://www.linkedin.com/in/bemnet-mersha-501745155/",
    ],
    knowsAbout: [
      "Multisensory Fusion",
      "Industrial Automation",
      "Fault Diagnosis and Condition Monitoring",
      "Physics-Informed Machine Learning",
      "Sensor Fault Detection, Isolation and Accommodation",
      "Adaptive Kalman Filtering",
      "Aerodynamic Flight Control Dynamics",
    ],
  };

  return (
    <html lang="en" className={`scroll-smooth ${newsreader.variable} ${manrope.variable}`}>
      <head>
        <meta name="theme-color" content="#00455e" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-gray-50 text-gray-800 antialiased selection:bg-[#00455e]/20 selection:text-[#00455e]">
        {children}
      </body>
    </html>
  );
}
