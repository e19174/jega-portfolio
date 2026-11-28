import { Briefcase } from "lucide-react";

const experience = [
  {
    role: "Software Engineering Intern",
    company: "Pearson Lanka (Pvt) Ltd",
    team: "Integrations Team",
    period: "Jun 2026 – Present",
    points: [
      "Migrated 4 shared libraries and 1 microservice of an LMS integration platform from Java 17 to Java 21, upgrading Spring Boot and the internal service framework, and moving unit tests from JUnit 4 to JUnit 5.",
      "Replaced the retired Netflix Hystrix circuit breaker with Resilience4j in a grade-sync client library without changing business behaviour.",
      "Raised a shared library's unit-test coverage from 49% to 79% with JUnit 5 and Mockito.",
      "Deployed UI and backend services to QA and staging through GitLab CI/CD (Nexus, AWS S3, AWS ECS), and wrote a deployment guide for the team's 3 UI components.",
      "Own the quarterly root-cause analysis of ServiceNow grade-sync incidents, separating genuine platform defects from LMS, data and user issues.",
      "Documented Snyk and ArmorCode security findings for team components with their source dependencies and remediation steps.",
    ],
    tags: ["Java 21", "Spring Boot", "Resilience4j", "JUnit 5", "Mockito", "GitLab CI/CD", "Docker", "AWS", "Snyk"],
  },
  {
    role: "Software Developer Intern",
    company: "Information Technology Center, University of Peradeniya",
    team: null,
    period: "Apr 2026 – May 2026",
    points: [
      "Designed and built the Smart Quiz Platform on my own: a real-time classroom quiz system where lecturers host quizzes and students join from their own devices without accounts.",
      "Implemented a server-controlled question flow over WebSocket (STOMP/SockJS), fixing timer drift, cross-session message leaks and dropped connections.",
      "Added JWT-secured lecturer accounts, CSV bulk question upload, a live leaderboard, an analytics dashboard and multi-sheet Excel reports.",
    ],
    tags: ["Spring Boot", "WebSocket", "React", "MySQL", "Spring Security", "Apache POI"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="relative px-6 py-24 overflow-hidden">

    {/* Background Glow */}
    <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
    <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

    <div className="relative mx-auto max-w-5xl">

      {/* Section Header */}
      <div className="mb-14 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Experience
        </p>

        <h2 className="section-title gradient-text">
          Where I've Worked
        </h2>

        <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
      </div>

      {/* Cards */}
      <div className="space-y-8">
        {experience.map((e) => (
          <div
            key={e.company}
            className="glass-card rounded-2xl p-8 transition-all duration-300"
          >
            <div className="flex items-start gap-6">

              {/* Icon */}
              <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                <Briefcase className="h-6 w-6" />
              </div>

              <div className="w-full">
                {/* Heading */}
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                  <h3 className="text-xl font-bold text-white">
                    {e.role}
                  </h3>
                  <p className="text-sm text-muted-foreground/70">
                    {e.period}
                  </p>
                </div>

                <p className="mt-1 text-base text-primary">
                  {e.company}
                  {e.team && <span className="text-muted-foreground"> · {e.team}</span>}
                </p>

                {/* Points */}
                <ul className="mt-5 space-y-3">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
