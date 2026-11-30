"use client";

import React from "react";
import { PORTFOLIO_DATA, AppointmentContribution } from "@/data/portfolioData";
import { Briefcase, Plane, BrainCircuit, ArrowUpRight } from "lucide-react";

const contributionIcons: Record<AppointmentContribution["icon"], React.ReactNode> = {
  aircraft: <Plane className="w-4 h-4 text-[#1B365D]/75" aria-hidden="true" />,
  brain: <BrainCircuit className="w-4 h-4 text-[#1B365D]/75" aria-hidden="true" />,
};

export default function Appointments() {
  const { appointments } = PORTFOLIO_DATA;

  return (
    <section id="appointments" className="mt-14 fade-in-section">
      <div className="mb-6">
        <h2 className="font-serif font-medium text-2xl sm:text-3xl text-gray-900 tracking-[-0.015em]">
          Academic Appointments
        </h2>
        <p className="font-sans text-sm text-[#5A6B7C] mt-1">
          Professional appointments, research leadership, and academic responsibilities.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm px-5 sm:px-8">
        <ul className="divide-y divide-gray-200/80">
          {appointments.map((item) => (
            <li key={item.id} className="py-7 first:pt-6 last:pb-6">
              <div className="grid grid-cols-1 sm:grid-cols-[24px_1fr_auto] gap-x-5 gap-y-2 items-start">
                {/* Left Icon Column (Desktop) */}
                <div className="hidden sm:flex pt-1.5 text-[#1B365D]/75">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </div>

                {/* Main Content Column */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif font-medium text-xl sm:text-[22px] text-gray-900 leading-snug tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <span className="sm:hidden font-sans text-xs font-medium text-[#5A6B7C] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <p className="font-sans text-sm mt-1">
                    <span className="font-semibold text-[#1B365D]">
                      {item.institution}
                    </span>
                    <span className="text-[#5A6B7C]"> · {item.location}</span>
                  </p>

                  <p className="font-sans text-sm sm:text-[15px] text-[#2C3E50] mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {item.contributions && item.contributions.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-gray-100">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6B7C] mb-3.5">
                        Selected Research Contributions
                      </p>
                      <ul className="divide-y divide-gray-100">
                        {item.contributions.map((contrib) => (
                          <li key={contrib.id} className="py-3.5 first:pt-0 last:pb-0">
                            <div className="flex items-start gap-3">
                              <div className="pt-0.5 flex-shrink-0">
                                {contributionIcons[contrib.icon]}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                    <h4 className="font-serif font-medium text-base text-gray-900 leading-snug">
                                      {contrib.title}
                                    </h4>
                                    {contrib.role && (
                                      <span className="font-sans text-xs font-medium text-[#5A6B7C]">
                                        · {contrib.role}
                                      </span>
                                    )}
                                  </div>
                                  <a
                                    href={`#project-${contrib.projectId}`}
                                    className="font-sans inline-flex items-center gap-1 text-xs font-medium text-[#1B365D] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/40 rounded"
                                  >
                                    <span>View project</span>
                                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                  </a>
                                </div>
                                <p className="font-sans text-sm text-[#5A6B7C] mt-1 leading-relaxed">
                                  {contrib.description}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Dates Column (Desktop) */}
                <div className="hidden sm:block text-right pt-1">
                  <span className="font-sans text-sm font-medium text-[#5A6B7C] tabular-nums whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
