import { Phone, Mail, Linkedin, Github, ExternalLink, MapPin, Calendar } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-bold uppercase tracking-[0.15em] text-foreground mb-3">
    {children}
  </h2>
);

const ExperienceItem = ({
  title,
  org,
  date,
  location,
  bullets,
}: {
  title: string;
  org: string;
  date: string;
  location?: string;
  bullets: string[];
}) => (
  <div className="mb-4 last:mb-0">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
        {title}
      </h3>
      <span className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
        <Calendar size={11} />
        {date}
      </span>
    </div>
    <div className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground mb-1">
      <span className="italic">{org}</span>
      {location && (
        <span className="flex items-center gap-1 text-xs">
          <MapPin size={11} />
          {location}
        </span>
      )}
    </div>
    <ul className="list-disc list-outside ml-4 space-y-0.5 text-sm text-card-foreground leading-relaxed">
      {bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  </div>
);

const ProjectItem = ({
  title,
  tech,
  date,
  bullets,
  link,
  linkLabel,
}: {
  title: string;
  tech: string;
  date: string;
  bullets: string[];
  link?: string;
  linkLabel?: string;
}) => (
  <div className="mb-4 last:mb-0">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
        {title} <span className="font-normal text-muted-foreground">| {tech}</span>
      </h3>
      <span className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
        <Calendar size={11} />
        {date}
      </span>
    </div>
    <ul className="list-disc list-outside ml-4 space-y-0.5 text-sm text-card-foreground leading-relaxed mt-1">
      {bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
      {link && (
        <li>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:underline"
          >
            {linkLabel || "Link"} <ExternalLink size={12} />
          </a>
        </li>
      )}
    </ul>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex items-start justify-center py-8 px-4 sm:py-12 md:py-16">
      <div
        className="resume-paper w-full max-w-[800px] bg-card text-card-foreground rounded-sm px-8 py-8 sm:px-12 sm:py-10 md:px-14 md:py-12"
        style={{ boxShadow: "var(--resume-shadow)" }}
      >
        {/* Header */}
        <header className="text-center mb-5">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-1">
            Kaustubh Deshpande
          </h1>
          <p className="text-base text-muted-foreground mb-3" style={{ fontFamily: "'Crimson Pro', serif" }}>
            B.Tech Student — Kotlin Multiplatform &amp; Android Development
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-card-foreground">
            <a href="tel:+917010519948" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone size={13} /> +91-7010519948
            </a>
            <a href="mailto:contact.deshkaustubh@gmail.com" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
              <Mail size={13} /> contact.deshkaustubh@gmail.com
            </a>
            <a href="https://linkedin.com/in/deshkaustubh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
              <Linkedin size={13} /> deshkaustubh
            </a>
            <a href="https://github.com/deshkaustubh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
              <Github size={13} /> deshkaustubh
            </a>
          </div>
        </header>

        <Separator className="mb-5" />

        {/* Summary */}
        <section className="mb-5">
          <SectionTitle>Summary</SectionTitle>
          <p className="text-sm leading-relaxed text-card-foreground">
            Android developer with hands-on experience in Kotlin, Jetpack Compose, and UI/UX design. Published app on the Google Play Store with active users. Contributor to the Kotlin ecosystem through mentorship and open-source libraries, including merged PRs for version upgrades and Calf KMP contributions.
          </p>
        </section>

        <Separator className="mb-5" />

        {/* Skills */}
        <section className="mb-5">
          <SectionTitle>Skills</SectionTitle>
          <div className="space-y-2">
            {[
              { label: "Languages & Frameworks", items: ["Kotlin", "Jetpack Compose", "Material 3"] },
              { label: "Mobile Development", items: ["Android", "Firebase", "Play Store Publishing"] },
              { label: "Open Source", items: ["Kotlin Ecosystem PRs", "Calf KMP Contributions"] },
              { label: "Tools", items: ["Android Studio", "IntelliJ IDEA", "Figma", "Git", "Notion", "Google Docs"] },
            ].map((group) => (
              <div key={group.label} className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-foreground min-w-[160px]">{group.label}:</span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="text-xs font-normal px-2.5 py-0.5 rounded-sm">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator className="mb-5" />

        {/* Experience */}
        <section className="mb-5">
          <SectionTitle>Experience</SectionTitle>
          <ExperienceItem
            title="Mentee – Kotlin Ecosystem Mentorship Program"
            org="Kotlin Foundation"
            date="Feb 2026 – Apr 2026"
            location="Remote"
            bullets={[
              "Submitted and merged PRs for Kotlin and Jetpack Compose version upgrades, ensuring ecosystem compatibility.",
              "Collaborated with mentors on open-source workflows and best practices.",
              "Contributed to the Calf Kotlin Multiplatform (KMP) library, focusing on reproducible bug fixes and maintainable architecture.",
            ]}
          />
          <ExperienceItem
            title="Trainee – FaangX Academy"
            org="FaangX Academy"
            date="Sep 2024 – Mar 2025"
            location="Remote"
            bullets={[
              "Designed intuitive UI for the Byaaj Book app using Figma and Material Design.",
              "Authored documentation and contributed to instruction tuning of the Gemini model for the Learn in Public app.",
              "Improved team workflows by capturing action points and managing tasks with Notion and Google Docs.",
            ]}
          />
        </section>

        <Separator className="mb-5" />

        {/* Projects */}
        <section className="mb-5">
          <SectionTitle>Projects</SectionTitle>
          <ProjectItem
            title="College Companion"
            tech="Kotlin, Jetpack Compose, Material 3"
            date="Jun 2025 – Present"
            bullets={[
              "Published on Google Play Store with 100+ active users.",
              "Developed 13 screens with responsive layouts, customization, and visual polish.",
              "Redesigned multiple screens, fixing 15+ bugs and ensuring theme consistency.",
            ]}
            link="https://play.google.com/store"
            linkLabel="Play Store"
          />
          <ProjectItem
            title="HRMS Application"
            tech="Kotlin, Jetpack Compose, Material 3"
            date="Jun 2025"
            bullets={[
              "Built complete front end with 10+ screens following clean architecture principles.",
              "Ensured design consistency with Material 3, improving UI/UX quality scores by 30%.",
              "Followed Play Store publishing guidelines, producing maintainable and scalable codebase.",
            ]}
            link="https://github.com/deshkaustubh"
            linkLabel="GitHub Repository"
          />
          <ProjectItem
            title="QuotesKMP"
            tech="Kotlin Multiplatform, Compose"
            date="KotlinConf KMP Contest 2026"
            bullets={[
              "Developed a cross-platform quotes app using Kotlin Multiplatform and Compose.",
              "Participated in KotlinConf KMP Contest 2026, showcasing multiplatform architecture.",
              "Implemented reusable modules and optimized Gradle configuration for scalability.",
            ]}
            link="https://github.com/deshkaustubh"
            linkLabel="GitHub Repository"
          />
        </section>

        <Separator className="mb-5" />

        {/* Education */}
        <section>
          <SectionTitle>Education</SectionTitle>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              B.Tech in Internet of Things (IoT)
            </h3>
            <span className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
              <Calendar size={11} />
              Aug 2023 – Aug 2027
            </span>
          </div>
          <p className="text-sm text-muted-foreground italic">Thakur College of Engineering and Technology, Mumbai</p>
          <p className="text-sm text-card-foreground mt-0.5">CGPA: <span className="font-semibold">9.13 / 10</span></p>
        </section>
      </div>
    </div>
  );
};

export default Index;
