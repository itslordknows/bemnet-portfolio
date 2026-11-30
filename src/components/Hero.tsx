"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GraduationCap, Mail } from "lucide-react";

export default function Hero() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <div id="about" className="space-y-10 pt-2">
      {/* About Profile Card — Exact Swiss Editorial Style */}
      <section className="flex flex-col md:flex-row items-center bg-gradient-to-br from-white to-navy-lightest p-6 sm:p-8 rounded-xl shadow-md border border-gray-100">
        <div className="md:w-auto text-center md:text-left mb-6 md:mb-0 flex-shrink-0">
          <div className="relative inline-block">
            <img
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full mx-auto md:mx-0 object-cover object-top border-2 border-navy shadow-lg"
              src="/bemnet.jpg"
              alt={personal.fullName}
              onError={(e) => {
                const target = e.currentTarget;
                target.src =
                  "https://ui-avatars.com/api/?name=Bemnet+Mersha&background=00455e&color=fff&size=200";
              }}
            />
          </div>
        </div>

        <div className="w-full flex-1 min-w-0 md:pl-7 text-left">
          <h1 className="font-serif font-medium text-[27px] sm:text-4xl lg:text-[38px] xl:text-[40px] text-gray-900 leading-[1.15] tracking-[-0.02em]">
            {personal.fullName.startsWith("Dr. Bemnet ") ? (
              <>
                Dr. Bemnet <br className="sm:hidden" />
                {personal.fullName.slice("Dr. Bemnet ".length)}
              </>
            ) : (
              personal.fullName
            )}
          </h1>
          {/* Professional Designation */}
          <p className="font-sans font-semibold text-lg sm:text-xl lg:text-[23px] text-navy mt-2 leading-snug">
            {personal.title}
          </p>
          {/* Supporting Subtitle */}
          <p className="font-sans font-normal text-sm sm:text-[15px] text-[#5A6B7C] mt-1.5 mb-5 tracking-wide">
            {personal.subtitle}
          </p>

          {/* Comment 3: Introduction */}
          <div className="space-y-3.5 text-gray-700 leading-relaxed text-left text-sm sm:text-base">
            <p>{personal.introP1}</p>
            <p>{personal.introP2}</p>
          </div>

          {/* Social / Academic Identifiers */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-gray-600">
            <a
              href={`mailto:${personal.links.email}`}
              className="inline-flex items-center gap-1.5 text-gray-600 hover:text-navy transition-colors text-sm font-medium"
              aria-label="Email"
              title={`Email: ${personal.links.email}`}
            >
              <Mail className="w-5 h-5 text-navy" />
              <span>Email</span>
            </a>

            <a
              href={personal.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-600 hover:text-navy transition-colors text-sm font-medium"
              aria-label="Google Scholar"
              title="Google Scholar Profile"
            >
              <GraduationCap className="w-5 h-5 text-navy" />
              <span>Google Scholar</span>
            </a>

            <a
              href={personal.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-600 hover:text-navy transition-colors text-sm font-medium"
              aria-label="ORCID"
              title="ORCID Profile"
            >
              <span className="w-5 h-5 rounded-full bg-[#A6CE39] text-white flex items-center justify-center text-xs font-bold font-serif">
                iD
              </span>
              <span>ORCID</span>
            </a>

            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-600 hover:text-navy transition-colors text-sm font-medium"
              aria-label="LinkedIn"
              title="LinkedIn Profile"
            >
              <svg
                className="w-4 h-4 fill-current text-navy"
                viewBox="0 0 24 24"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
