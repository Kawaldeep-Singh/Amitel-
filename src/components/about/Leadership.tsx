import React from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";

const TEAM_MEMBERS = [
  {
    name: "[NAME]",
    role: "[ROLE]",
    image: "/images/about/team-1.jpg",
    initials: "TM",
    linkedin: "#",
  },
  {
    name: "[NAME]",
    role: "[ROLE]",
    image: "/images/about/team-2.jpg",
    initials: "TM",
    linkedin: "#",
  },
  {
    name: "[NAME]",
    role: "[ROLE]",
    image: "/images/about/team-3.jpg",
    initials: "TM",
    linkedin: "#",
  },
  {
    name: "[NAME]",
    role: "[ROLE]",
    image: "/images/about/team-4.jpg",
    initials: "TM",
    linkedin: "#",
  },
];

export default function Leadership() {
  return (
    <section
      id="team"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <Container>
        <SectionHeader
          eyebrow="Our Team"
          title="Meet the People Behind Amitel"
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.image}
              className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:border-red-200 transition-colors flex flex-col"
            >
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 mb-4 border border-slate-200/60">
                <ImageOrPlaceholder
                  src={member.image}
                  alt={`Leadership team member ${index + 1} at Amitel`}
                  fill
                  initials={member.initials}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-amitel-navy leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                    {member.role}
                  </p>
                </div>

                <a
                  href={member.linkedin}
                  aria-label={`LinkedIn profile for team member ${index + 1}`}
                  className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-500 hover:bg-amitel-red hover:border-amitel-red hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm font-medium text-slate-600">
          Backed by a certified network and support team available 24/7.
        </p>
      </Container>
    </section>
  );
}
