const AboutSection = () => (
  <section
    id="about"
    className="relative px-6 py-24 overflow-hidden"
  >
    {/* Background Glow */}
    <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

    <div className="relative mx-auto max-w-4xl text-center">

      {/* Section Label */}
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
        About Me
      </p>

      {/* Gradient Title */}
      <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight">
        <span className="gradient-text">Who I Am</span>
      </h2>

      {/* Gradient Divider */}
      <div className="mx-auto mt-6 mb-10 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

      {/* Glass Card Content */}
      <div className="glass-card rounded-3xl p-8 md:p-12 text-left md:text-center">
        <p className="text-lg leading-relaxed text-muted-foreground">
          I have completed my BSc Eng in Computer Engineering at the University
          of Peradeniya (final semester results pending) and am a Software Engineering
          Intern at Pearson, where I work
          in a distributed agile team on the platform that connects learning
          management systems such as Canvas, Blackboard and Moodle to Pearson's
          learning tools. My work there covers framework migrations, fault
          tolerance, unit testing, CI/CD deployments and incident analysis.
        </p>

        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Outside work I have built real-time web apps, an IoT greenhouse system
          and a management information system, and for my final-year research I
          built the live attack testbed for a machine-learning intrusion
          detection system. I care about clean, well-tested code and software
          that stays reliable and secure in production.
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
