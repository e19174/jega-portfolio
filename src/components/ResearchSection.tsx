import { FlaskConical, Github, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const research = {
  title: "Hierarchical Hybrid Framework for Intrusion Detection in Network and Application Layers",
  subtitle: "Final Year Research Project · Team of 3",
  period: "2026",
  points: [
    "Co-developed a dual-stream intrusion detection framework with a three-stage cascade (attack detection → zero-day routing → attack classification); the network stream reached 98% detection and 97% classification accuracy across 14 attack families.",
    "Chose and prepared the CSE-CIC-IDS2018 dataset (6.87M flows) after comparing 5 public datasets, and selected 41 of 80+ features using correlation, mutual information, Random Forest importance and RFE.",
    "Built the complete real-time testbed: attacker/victim VMs generating 14 attack families live (Slowloris, LOIC/HOIC, SQLMap, Hydra), with a Wireshark → CICFlowMeter pipeline feeding the trained models.",
    "Validated the deployed IDS on live traffic with 91% zero-day recall and under 4% false alarms at 68 ms average latency per flow.",
  ],
  contribution:
    "Led the real-time testbed and live evaluation; contributed to the literature review, data preparation and feature selection.",
  tags: ["Python", "pandas", "scikit-learn", "XGBoost", "LightGBM", "Wireshark", "CICFlowMeter", "SQLMap", "Hydra"],
  links: [
    {
      label: "Paper",
      url: `${import.meta.env.BASE_URL}Final_Report_Group13.pdf`,
      icon: FileText,
    },
    {
      label: "GitHub",
      url: "https://github.com/cepdnaclk/e20-4yp-A-Hierarchical-Hybrid-Framework-for-Intrusion-Detection-in-Network-and-Application-Layers",
      icon: Github,
    },
    {
      label: "Project Page",
      url: "https://cepdnaclk.github.io/e20-4yp-A-Hierarchical-Hybrid-Framework-for-Intrusion-Detection-in-Network-and-Application-Layers/",
      icon: ExternalLink,
    },
  ],
};

const ResearchSection = () => (
  <section id="research" className="relative px-6 py-24 overflow-hidden">

    {/* Background Glow */}
    <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

    <div className="relative mx-auto max-w-5xl">

      {/* Section Header */}
      <div className="mb-14 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Research
        </p>

        <h2 className="section-title gradient-text">
          Research Work
        </h2>

        <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
      </div>

      {/* Card */}
      <div className="glass-card rounded-2xl p-8 transition-all duration-300">
        <div className="flex items-start gap-6">

          {/* Icon */}
          <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            <FlaskConical className="h-6 w-6" />
          </div>

          <div className="w-full">
            {/* Heading */}
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
              <h3 className="text-xl font-bold text-white">
                {research.title}
              </h3>
              <p className="shrink-0 text-sm text-muted-foreground/70">
                {research.period}
              </p>
            </div>

            <p className="mt-1 text-base text-primary">
              {research.subtitle}
            </p>

            {/* Points */}
            <ul className="mt-5 space-y-3">
              {research.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-muted-foreground leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Contribution */}
            <p className="mt-5 text-muted-foreground leading-relaxed">
              <span className="font-semibold text-white">My contribution: </span>
              {research.contribution}
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {research.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {research.links.map((l) => (
                <Button
                  key={l.label}
                  asChild
                  className="btn-premium text-white px-4 py-2 text-sm rounded-lg"
                >
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    <l.icon className="mr-2 h-4 w-4" />
                    {l.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ResearchSection;
