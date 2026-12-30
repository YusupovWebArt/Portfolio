'use client'

import { SiReact, SiWordpress, SiGoogleanalytics } from "react-icons/si";
import { LuBrainCircuit, LuGlobe, LuBriefcase } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const ab = t.about;

  const highlights = [
    {
      icon: <SiWordpress aria-hidden="true" className="w-6 h-6" />,
      title: ab.highlights.wpTitle,
      points: ab.highlights.wpPoints,
    },
    {
      icon: <SiReact aria-hidden="true" className="w-6 h-6" />,
      title: ab.highlights.appTitle,
      points: ab.highlights.appPoints,
    },
    {
      icon: <SiGoogleanalytics aria-hidden="true" className="w-6 h-6" />,
      title: ab.highlights.seoTitle,
      points: ab.highlights.seoPoints,
    },
    {
      icon: <LuBrainCircuit aria-hidden="true" className="w-6 h-6" />,
      title: ab.highlights.aiTitle,
      points: ab.highlights.aiPoints,
    },
  ];

  const education = [
    {
      year: `2024-${ab.presentLabel}`,
      title: ab.education.item0.title,
      institution: ab.education.item0.institution,
      badge: ab.education.item0.badge,
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.soloRnd.label}</strong>{" "}
              {ab.education.item0.description.soloRnd.text}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.wp.label}</strong>{" "}
              {ab.education.item0.description.wp.text}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.react.label}</strong>{" "}
              {ab.education.item0.description.react.text}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.seoGeo.label}</strong>{" "}
              {ab.education.item0.description.seoGeo.text}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.ai.label}</strong>{" "}
              {ab.education.item0.description.ai.text}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item0.description.emerging.label}</strong>{" "}
              {ab.education.item0.description.emerging.text}
            </span>
          </li>
        </ul>
      ),
    },
    {
      year: "2016",
      title: ab.education.item1.title,
      institution: "W3schools, Coursera, Udemy, Codecademy, SoloLearn, Programminghub, YouTube",
      badge: ab.education.item1.badge,
      description: (
        <div className="space-y-3">
          <p>{ab.education.item1.description.intro}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {["MDN Web Docs", "WordPress Codex", "Coursera", "Udemy", "Codecademy", "W3C"].map((tag, idx) => (
              <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      year: "2005-2010",
      title: ab.education.item2.title,
      institution: ab.education.item2.institution,
      badge: ab.education.item2.badge,
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item2.description.spec.label}</strong>{" "}
              {ab.education.item2.description.spec.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.education.item2.description.infra.label}</strong>{" "}
              {ab.education.item2.description.infra.text}
            </span>
          </li>
        </ul>
      ),
    },
  ];

  const workExperience = [
    {
      year: `2025-${ab.presentLabel}`,
      title: ab.work.itemSolo.title,
      company: ab.work.itemSolo.company,
      companyUrl: "https://www.fullstackailab.com",
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.itemSolo.desc.solopreneur.label}</strong>{" "}
              {ab.work.itemSolo.desc.solopreneur.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.itemSolo.desc.fullstackAiLab.label}</strong>{" "}
              {ab.work.itemSolo.desc.fullstackAiLab.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.itemSolo.desc.unitrition.label}</strong>{" "}
              {ab.work.itemSolo.desc.unitrition.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.itemSolo.desc.laboralcv.label}</strong>{" "}
              {ab.work.itemSolo.desc.laboralcv.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.itemSolo.desc.portfolioPlatform.label}</strong>{" "}
              {ab.work.itemSolo.desc.portfolioPlatform.text}
            </span>
          </li>
        </ul>
      ),
    },
    {
      year: "2021-2026",
      title: ab.work.item0.title,
      company: "Frontdeskhelpers",
      companyUrl: "https://frontdeskhelpers.com/",
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item0.desc.wpWix.label}</strong>{" "}
              {ab.work.item0.desc.wpWix.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item0.desc.lifecycle.label}</strong>{" "}
              {ab.work.item0.desc.lifecycle.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item0.desc.uiux.label}</strong>{" "}
              {ab.work.item0.desc.uiux.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item0.desc.perf.label}</strong>{" "}
              {ab.work.item0.desc.perf.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item0.desc.agile.label}</strong>{" "}
              {ab.work.item0.desc.agile.text}
            </span>
          </li>
        </ul>
      ),
    },
    {
      year: "2020-2021",
      title: ab.work.item1.title,
      company: "Agenturro",
      companyUrl: "https://www.agenturro.co/",
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item1.desc.bespoke.label}</strong>{" "}
              {ab.work.item1.desc.bespoke.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item1.desc.fullCycle.label}</strong>{" "}
              {ab.work.item1.desc.fullCycle.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item1.desc.modernization.label}</strong>{" "}
              {ab.work.item1.desc.modernization.text}
            </span>
          </li>
        </ul>
      ),
    },
    {
      year: "2016-2024",
      title: ab.work.item2.title,
      company: ab.work.item2.company,
      companyUrl: "https://freelancehunt.com/freelancer/arsly.html",
      description: (
        <ul className="space-y-2 mt-2 list-none">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item2.desc.delivered.label}</strong>{" "}
              {ab.work.item2.desc.delivered.text}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-lime-500 mt-1.5 shrink-0"></span>
            <span>
              <strong className="text-slate-800 dark:text-white">{ab.work.item2.desc.ecommerce.label}</strong>{" "}
              {ab.work.item2.desc.ecommerce.text}
            </span>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="py-20 scroll-mt-20 lg:scroll-mt-24 bg-slate-50 dark:bg-slate-800 transition-colors duration-300"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                {ab.sectionTitle}
              </h2>
              <div className="space-y-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>{ab.bio.p1}</p>
                <p>{ab.bio.p2}</p>
                <p>{ab.bio.p3}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-lime-500 mb-2">
                  50+
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  {ab.stats.projects}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-lime-500 mb-2">
                  5+
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  {ab.stats.experience}
                </div>
              </div>
            </div>
          </div>

          {/* Creative Photo Column */}
          <div className="relative">
            {/* Main Photo Container */}
            <div className="relative bg-white dark:bg-slate-700 rounded-3xl overflow-hidden shadow-2xl max-w-sm mx-auto">
              <div className="aspect-[9/16] relative">
                <img
                  src="/Portfolio/images/hero-pic.webp"
                  alt="Artur Yusupov - Web developer"
                  title="Artur Yusupov - Web developer"
                  className="w-full h-full object-cover"
                />

                {/* Creative Overlay with Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent p-6">
                  <div className="text-white">
                    <h4 className="font-bold text-lg mb-1">Artur Yusupov</h4>
                    <p className="text-slate-200 text-sm mb-2">{ab.photoCaption.role}</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5"><LuGlobe aria-hidden="true" className="w-3.5 h-3.5" />{ab.photoCaption.location}</span>
                      <span className="inline-flex items-center gap-1.5"><LuBriefcase aria-hidden="true" className="w-3.5 h-3.5" />{ab.photoCaption.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-400 to-blue-400 dark:from-lime-400 dark:to-lime-500 rounded-2xl opacity-80 blur-sm rotate-12"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 dark:from-lime-500 dark:to-lime-400 rounded-full opacity-60 blur-sm"></div>

            {/* Status Badge */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-emerald-700 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
              {ab.availableForProjects}
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 -left-8 w-3 h-3 bg-purple-500 dark:bg-lime-500 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -right-6 w-2 h-2 bg-blue-500 dark:bg-lime-400 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-1/4 -left-4 w-4 h-4 bg-purple-400 dark:bg-lime-600 rounded-full animate-pulse delay-500"></div>
          </div>
        </div>

        {/* Highlights Grid - Full Width */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white dark:bg-slate-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-600 hover:border-lime-200 dark:hover:border-purple-200 group"
            >
              <div aria-hidden="true" className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-lime-100 dark:to-lime-200 rounded-xl flex items-center justify-center text-purple-600 dark:text-lime-600 mb-4 group-hover:scale-110 transition-transform duration-200">
                {item.icon}
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <ul className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-2 list-none mt-2">
                {item.points.map((pt, i) => (
                  <li key={i} className="relative pl-4 before:absolute before:left-0 before:top-[8px] before:w-1.5 before:h-1.5 before:bg-purple-500 dark:before:bg-lime-500 before:rounded-full">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* My Journey - Education and Work Experience */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            {ab.myJourney}
          </h3>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Education Timeline */}
            <div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center">
                {ab.educationTitle}
              </h4>
              <div className="relative">
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-blue-400 dark:from-lime-400 dark:to-lime-600"></div>

                {education.map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-start mb-8 last:mb-0"
                  >
                    <div className="w-8 h-8 sm:w-12 sm:h-12 shrink-0 bg-gradient-to-br from-purple-500 to-blue-500 dark:from-lime-500 dark:to-lime-600 rounded-full flex items-center justify-center text-white font-bold text-[10px] sm:text-xs shadow-lg relative z-10">
                      {item.year.includes(ab.presentLabel)
                        ? ab.nowLabel
                        : item.year.split("-")[0]}
                    </div>
                    <div className="ml-3 sm:ml-6 flex-1 min-w-0">
                      <div className="bg-white dark:bg-slate-700 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-purple-600 dark:text-lime-500 font-bold text-sm">
                            {item.year}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded">
                            {item.badge}
                          </span>
                        </div>
                        <h5 className="font-semibold text-slate-900 dark:text-white mb-1">
                          {item.title}
                        </h5>
                        <div className="text-blue-600 dark:text-lime-500 font-medium text-sm mb-2">
                          {item.institution}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience Timeline */}
            <div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center">
                {ab.workTitle}
              </h4>
              <div className="relative">
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 to-teal-400 dark:from-lime-400 dark:to-lime-600"></div>

                {workExperience.map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-start mb-8 last:mb-0"
                  >
                    <div className="w-8 h-8 sm:w-12 sm:h-12 shrink-0 bg-gradient-to-br from-green-500 to-teal-500 dark:from-lime-500 dark:to-lime-600 rounded-full flex items-center justify-center text-white font-bold text-[10px] sm:text-xs shadow-lg relative z-10">
                      {item.year.includes(ab.presentLabel)
                        ? ab.nowLabel
                        : item.year.split("-")[0]}
                    </div>
                    <div className="ml-3 sm:ml-6 flex-1 min-w-0">
                      <div className="bg-white dark:bg-slate-700 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow">
                        <div className="text-emerald-700 dark:text-lime-400 font-bold text-sm mb-1">
                          {item.year}
                        </div>
                        <h5 className="font-semibold text-slate-900 dark:text-white mb-1">
                          {item.title}
                        </h5>
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="text-teal-700 dark:text-lime-400 font-medium text-sm mb-2 hover:text-teal-800 dark:hover:text-lime-300 transition-colors underline decoration-dotted underline-offset-2 inline-block cursor-pointer"
                        >
                          {item.company}
                        </a>
                        <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mt-2">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
