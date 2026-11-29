import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import CvActions from "./cv-actions";
import "./cv.css";

export const metadata: Metadata = {
  title: "Curriculum Vitae | Onkemetse Khavara",
  description: "Computer Science graduate and software developer. Professional experience, independent software projects, website builds, technical skills and research interests.",
  alternates: { canonical: "/cv" },
};

const skills = [
  ["Programming languages", "Python, JavaScript (ES6+), TypeScript, Java, C#, C++, Assembly (basic familiarity)"],
  ["Web development", "React, Next.js, HTML5, CSS3, Tailwind CSS, responsive interfaces, component architecture and state management"],
  ["Backend & integration", "REST APIs, Firebase Authentication, Cloud Firestore, application data flows, backend integration and environment configuration"],
  ["AI & intelligent systems", "Google Gemini API, Gemini Vision, prompt structuring, structured JSON outputs, state-driven logic, safety gating and text-to-speech"],
  ["Desktop & creative software", "Desktop application development, illustration workflows, manuscript tools, EPUB/PDF export and creative product architecture"],
  ["Tools & delivery", "Git, GitHub, Visual Studio Code, Vercel, Figma, deployment workflows and cloud logging"],
  ["Quantum computing foundations", "Introductory quantum computing and foundational work with Qiskit"],
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="cv-section"><h2>{title}</h2>{children}</section>;
}

function ProjectLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="cv-project-link" href={href} target="_blank" rel="noreferrer">{children}</a>;
}

export default function CVPage() {
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link href="/" className="cv-back">Onkemetse <span>Khavara</span></Link>
        <CvActions />
      </div>
      <article className="cv-document">
        <header className="cv-header">
          <p className="cv-kicker">CURRICULUM VITAE</p>
          <h1>Onkemetse Khavara</h1>
          <p className="cv-role">Software Developer · BSc Computer Science · Chief Technology &amp; Operations Officer</p>
          <p className="cv-contact">White City, Francistown, Botswana <span>·</span> +267 756 19381 <span>·</span> darynnparker@gmail.com</p>
          <p className="cv-availability">Open to remote, hybrid and relocation opportunities</p>
        </header>

        <Section title="Professional summary">
          <p>
            Computer Science graduate and independent software developer working across web development, desktop applications, API integrations and AI-enabled systems. Currently serving as Chief Technology &amp; Operations Officer at McKay &amp; Co Plant Hire, contributing to technology initiatives, digital infrastructure and operational planning. Independent work includes a custom-built developer portfolio, multi-page website concepts and software projects such as The Bind Suite, OmniTech and an AI-driven roleplaying engine. Long-term academic interests focus on nanoscience and nanotechnology, computational modelling, quantum technologies and intelligent robotics, with the goal of pursuing doctoral research in the field.
          </p>
        </Section>

        <Section title="Technical skills">
          <div className="cv-skills">
            {skills.map(([label, detail]) => (
              <div className="cv-skill" key={label}><strong>{label}</strong><span>{detail}</span></div>
            ))}
          </div>
          <p className="cv-learning-line"><strong>Currently exploring:</strong> Rust for systems programming.</p>
        </Section>

        <Section title="Professional experience">
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Chief Technology &amp; Operations Officer (CTOO)</h3><span>2026–Present</span></div>
            <p className="cv-org">McKay &amp; Co Plant Hire Proprietary Limited · Botswana</p>
            <ul>
              <li>Lead technology initiatives and contribute to operational development, digital infrastructure and technology planning.</li>
              <li>Designed and developed the company website using Next.js and TypeScript, creating a digital platform for presenting equipment, services and quotation enquiries.</li>
              <li>Identify digital solutions and improvements that support business operations and the company's service delivery.</li>
              <li>Work with company leadership to align technology decisions and implementation with business objectives.</li>
            </ul>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Temporary Stock Controller</h3><span>2018</span></div>
            <p className="cv-org">Game Stores · Francistown, Botswana</p>
            <ul>
              <li>Maintained stock records and supported inventory monitoring, verification and control in a fast-paced retail environment.</li>
            </ul>
          </div>
        </Section>

        <div className="cv-page-break" />

        <Section title="Selected software & digital projects">
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Onkemetse Khavara · Personal Portfolio</h3><span>Independent build · 2026</span></div>
            <p className="cv-org">Responsive developer portfolio and project showcase</p>
            <ul>
              <li>Designed and developed a responsive portfolio with Next.js, React, TypeScript, Tailwind CSS and Motion, including a custom animated terminal opening and glass-inspired interface.</li>
              <li>Built project filtering, interactive navigation and a multi-stage project enquiry workflow with validation and Formspree integration.</li>
              <li>Integrated live currency-rate data for indicative international pricing and created a print-ready CV experience.</li>
            </ul>
            <p className="cv-project-links"><ProjectLink href="https://onkemetse-portfolio.vercel.app">View live portfolio</ProjectLink></p>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Independent Website Concept Builds</h3><span>Design &amp; development · 2026</span></div>
            <p className="cv-org">A collection of independently developed website concepts, clearly presented as concept work rather than commissioned client projects.</p>
            <ul>
              <li>Created distinct multi-page experiences for <ProjectLink href="https://gremconstructions.netlify.app/">Grem Constructions</ProjectLink>, <ProjectLink href="https://bella-lumiere.netlify.app/">Bella Lumière</ProjectLink>, <ProjectLink href="https://mokoro-house.vercel.app/">Mokoro House</ProjectLink>, <ProjectLink href="https://the-grand-house.vercel.app/">The Grand House</ProjectLink> and <ProjectLink href="https://little-acacia-weld.vercel.app/index.html">Little Acacia Guest House</ProjectLink>.</li>
              <li>Explored different brand identities and customer journeys, including construction service presentations, project galleries, product catalogues, accommodation discovery, booking enquiries and quotation flows.</li>
              <li>Developed responsive layouts and reusable interface patterns across hospitality, retail and construction concepts.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>The Bind Suite</h3><span>Independent software engineering project</span></div>
            <p className="cv-org">A creative software ecosystem designed to connect specialised tools and improve production workflows while preserving user control and flexibility.</p>
            <h4>InkBind · Writing and manuscript development</h4>
            <ul>
              <li>Built a functional desktop writing application with manuscript organisation, chapter editing, custom titles and scene breaks.</li>
              <li>Added search, typography customisation, embedded font support, EPUB export and PDF export/printing.</li>
            </ul>
            <p className="cv-status">Status: Functionally usable; undergoing bug fixes, UI refinement and further feature development.</p>
            <h4>SketchBind · Digital illustration and 2D drawing</h4>
            <ul>
              <li>Developed a functional desktop illustration application with a mouse-friendly drawing environment and editable artwork foundations.</li>
              <li>Explored geometric precision, organic expression, drawing assistance and direct artistic control.</li>
            </ul>
            <p className="cv-status">Status: Functionally usable; undergoing bug fixes, interface refinement and additional development.</p>
            <h4>ComicBind · Comic and manga production</h4>
            <p>In development, focused on panel composition, visual storytelling and reusable creative assets. The wider ecosystem is planned to span ten specialised creative applications.</p>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>OmniTech</h3><span>Google Gemini Hackathon · Independent entry</span></div>
            <p className="cv-org">AI-powered field safety system</p>
            <ul>
              <li>Designed and developed a safety assistant using device camera input and Google Gemini Vision.</li>
              <li>Implemented structured SAFE, DANGER and UNCERTAIN classifications with conditional application behaviour and safeguards against unsafe guidance in hazardous or ambiguous conditions.</li>
              <li>Integrated Firebase session logging and traceability, plus text-to-speech for hands-free interaction.</li>
            </ul>
            <p className="cv-status">Technologies: React, JavaScript, Google Gemini API, Gemini Vision, Firebase and text-to-speech.</p>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Infinite Game Master</h3><span>AI-driven roleplaying engine</span></div>
            <ul>
              <li>Built a full-stack text-based roleplaying application using React and Next.js, with Google Gemini for dynamic non-player characters, narrative generation and context-aware interactions.</li>
              <li>Added Firebase-backed persistent world data and multiplayer session synchronisation, with structured JSON state for character progression and world events.</li>
            </ul>
          </div>

          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>M.A.R.K</h3><span>Independent R&amp;D · Concept development</span></div>
            <p>Personal AI research and engineering companion concept exploring persistent contextual memory, voice-first interaction, advanced reasoning and tool integration. The project informs broader interests in autonomous agents, human-computer interaction, computational intelligence and robotics.</p>
          </div>
        </Section>

        <div className="cv-page-break" />

        <Section title="Education & completed learning">
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Bachelor of Science in Computer Science</h3><span>Completed 2026</span></div>
            <p className="cv-org">University of the People</p>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Introduction to Quantum Computing</h3><span>Completed</span></div>
            <p className="cv-org">The Coding School · IBM</p>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-heading"><h3>Introduction to Aerospace Structures &amp; Materials</h3><span>Completed</span></div>
            <p className="cv-org">edX</p>
          </div>
        </Section>

        <Section title="Research interests & academic direction">
          <p>
            Nanoscience and nanotechnology, nanomaterials, computational modelling, quantum technologies, energy-efficient systems and intelligent robotics. Long-term academic goal: pursue PhD-level research in nanoscience or nanotechnology, with particular interest in the foundations that could support intelligent, self-reconfiguring robotic systems.
          </p>
        </Section>

        <Section title="Spoken languages">
          <p>Setswana: Native <span className="cv-dot">·</span> English: Professional <span className="cv-dot">·</span> German: Beginner <span className="cv-dot">·</span> French: Beginner <span className="cv-dot">·</span> Spanish: Beginner</p>
        </Section>

        <footer className="cv-footer">Onkemetse Khavara <span>·</span> Francistown, Botswana</footer>
      </article>
    </main>
  );
}
