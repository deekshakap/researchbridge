
import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

type Opportunity = {
  id: string;
  title: string;
  kind: string;
  field: string;
  description: string;
  pay: string;
  status: string;
  contact?: string;
  url?: string;
};

// Initial demonstration data

const seed: Opportunity[] = [
  {
    id: "1",
    title: "Quantum Computing Laboratory",
    kind: "Labs",
    field: "Engineering",
    description:
      "Explore quantum circuits, simulation, quantum algorithms and error mitigation.",
    pay: "Not specified",
    status: "Example recruiting"
  },
  {
    id: "2",
    title: "Computational Biology Research",
    kind: "Faculty",
    field: "Biology",
    description:
      "Example faculty research opportunity involving computational modeling and biological data.",
    pay: "Unpaid",
    status: "Example recruiting"
  },
  {
    id: "3",
    title: "Efficient Machine Learning",
    kind: "Graduate network",
    field: "Computer Science",
    description:
      "Example PhD project seeking undergraduate assistance with model benchmarking, experimentation and data analysis.",
    pay: "Not specified",
    status: "Example recruiting"
  },
  {
    id: "4",
    title: "NSF Research Experiences for Undergraduates",
    kind: "External programs",
    field: "Multiple disciplines",
    description:
      "Explore undergraduate research programs offered by universities across the United States.",
    pay: "Varies",
    status: "Check official website",
    url: "https://www.nsf.gov/funding/initiatives/reu"
  },
  {
    id: "5",
    title: "DOE Science Undergraduate Laboratory Internships",
    kind: "External programs",
    field: "Engineering",
    description:
      "Explore research internships at participating national laboratories.",
    pay: "Varies",
    status: "Check official website",
    url: "https://science.osti.gov/wdts/suli"
  }
];

// Read information stored in the browser

function read<T,>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

const pages = [
  "Home",
  "Explore research",
  "Labs",
  "Faculty",
  "Graduate network",
  "External programs",
  "Partnerships",
  "Dashboard",
  "Post opportunity"
];

function App() {

  const [page, P] = useState("Home");
  const [q, Q] = useState("");
  const [field, F] = useState("All");
  const [pay, Y] = useState("All");

  const [saved, S] = useState<string[]>(
    () => read("saved", [])
  );

  const [items, I] = useState<Opportunity[]>(
    () => read("items", seed)
  );

  const [tracking, T] = useState<Record<string, string>>(
    () => read("tracking", {})
  );

  const [notice, N] = useState("");

  // Navigate between pages

  function go(p: string) {
    P(p);
    Q("");
    F("All");
    Y("All");
    N("");
    window.scrollTo(0, 0);
  }

  // Save or remove an opportunity

  function save(id: string) {

    const updated = saved.includes(id)
      ? saved.filter(x => x !== id)
      : [...saved, id];

    S(updated);

    localStorage.setItem(
      "saved",
      JSON.stringify(updated)
    );
  }

  // Track application progress

  function track(id: string, value: string) {

    const updated = {
      ...tracking,
      [id]: value
    };

    T(updated);

    localStorage.setItem(
      "tracking",
      JSON.stringify(updated)
    );
  }

  // Filter research opportunities

  const visible = items.filter(x =>

    (
      page === "Dashboard"
        ? saved.includes(x.id)
        : page === "Home" || x.kind === page
    )

    && (field === "All" || x.field === field)

    && (pay === "All" || x.pay === pay)

    && `${x.title} ${x.description} ${x.field}`
      .toLowerCase()
      .includes(q.toLowerCase())

  );

  // Reusable opportunity cards

  function cards(list: Opportunity[]) {

    return (
      <div className="cards">

        {list.map(x => (

          <article key={x.id}>

            <span className="tag">
              {x.kind}
            </span>

            <span className="status">
              {x.status}
            </span>

            <h3>{x.title}</h3>

            <small>
              {x.field} · {x.pay}
            </small>

            <p>{x.description}</p>

            <div className="actions">

              <button onClick={() => save(x.id)}>
                {saved.includes(x.id)
                  ? "★ Saved"
                  : "☆ Save opportunity"}
              </button>

              {x.url && (
                <a
                  href={x.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official website ↗
                </a>
              )}

              {x.contact && (
                <a href={"mailto:" + x.contact}>
                  Contact researcher
                </a>
              )}

            </div>

            {page === "Dashboard" && (

              <label>

                Application progress

                <select
                  value={tracking[x.id] || "Interested"}
                  onChange={e => track(x.id, e.target.value)}
                >

                  {[
                    "Interested",
                    "Contacted",
                    "Applied",
                    "Interview",
                    "Accepted",
                    "Closed"
                  ].map(v => (
                    <option key={v}>{v}</option>
                  ))}

                </select>

              </label>

            )}

          </article>

        ))}

        {!list.length && (
          <p>No matching opportunities found.</p>
        )}

      </div>
    );
  }

  return (

    <>

      {/* HEADER */}

      <header>

        <a
          className="brand"
          href="#"
          onClick={() => go("Home")}
        >
          Research<span>Bridge</span>

          <small>
            UNIVERSITY RESEARCH NETWORK
          </small>

        </a>

        <button onClick={() => go("Dashboard")}>
          My dashboard · {saved.length}
        </button>

      </header>

      {/* NAVIGATION */}

      <nav>

        {pages.map(p => (

          <button
            key={p}
            className={page === p ? "active" : ""}
            onClick={() => go(p)}
          >
            {p}
          </button>

        ))}

      </nav>

      <main>

        <div className="banner">
          Independent student prototype · Sample listings
          are not verified research openings.
        </div>

        {/* HOME PAGE */}

        {page === "Home" ? (

          <>

            <section className="hero">

              <div className="eyebrow">
                DISCOVER. CONNECT. CONTRIBUTE.
              </div>

              <h1>
                Your research journey
                <br />
                starts here.
              </h1>

              <p>
                From your first question to your next discovery.
                Explore research, connect with mentors and find
                opportunities on campus and beyond.
              </p>

              <button
                className="primary"
                onClick={() => go("Explore research")}
              >
                I'm new to research →
              </button>

              {" "}

              <button onClick={() => go("Labs")}>
                Find opportunities
              </button>

            </section>

            <h2>Find your next step</h2>

            <div className="cards">

              {[
                [
                  "Explore research",
                  "Not sure where to start? Discover what research looks like and whether it is right for you."
                ],
                [
                  "Faculty",
                  "Find professors and laboratories actively recruiting undergraduate researchers."
                ],
                [
                  "Graduate network",
                  "Connect with PhD students and contribute to their ongoing research projects."
                ],
                [
                  "External programs",
                  "Discover fellowships, research internships and opportunities beyond your university."
                ]
              ].map(([p, d]) => (

                <article key={p}>

                  <h3>{p}</h3>

                  <p>{d}</p>

                  <button onClick={() => go(p)}>
                    Explore →
                  </button>

                </article>

              ))}

            </div>

            <h2>Featured research opportunities</h2>

            {cards(items.slice(0, 3))}

          </>

        ) : page === "Explore research" ? (

          /* RESEARCH DISCOVERY PAGE */

          <>

            <h1>Is research right for you?</h1>

            <p>
              Research is a process of asking questions,
              testing ideas and communicating evidence.
              You do not need previous research experience
              to begin exploring your interests.
            </p>

            <h2>Discover research disciplines</h2>

            <div className="cards">

              {[
                [
                  "Engineering",
                  "Build prototypes, test hardware, design systems and develop technological solutions."
                ],
                [
                  "Computer Science",
                  "Develop algorithms, train machine learning models and analyze computational systems."
                ],
                [
                  "Biology",
                  "Investigate living systems through experimentation, modeling and data analysis."
                ],
                [
                  "Physics",
                  "Explore physical phenomena through theoretical and experimental research."
                ],
                [
                  "Chemistry",
                  "Investigate molecular structures, materials and chemical reactions."
                ],
                [
                  "Social Sciences",
                  "Study human behavior, institutions, economics and social systems."
                ]
              ].map(([f, d]) => (

                <article key={f}>

                  <h3>{f}</h3>

                  <p>{d}</p>

                  <button
                    onClick={() => {
                      go("Labs");
                      F(f);
                    }}
                  >
                    Explore labs
                  </button>

                </article>

              ))}

            </div>

            <h2>How to get started</h2>

            <ol>
              <li>
                Identify a question or topic you are curious about.
              </li>
              <li>
                Explore laboratories and their recent publications.
              </li>
              <li>
                Learn about research methods and required skills.
              </li>
              <li>
                Connect with faculty and graduate researchers.
              </li>
              <li>
                Ask about mentorship, compensation and time commitments.
              </li>
              <li>
                Apply for a project that aligns with your interests.
              </li>
            </ol>

            <h2>Additional resources</h2>

            <a
              href="https://ugresearch.umd.edu/"
              target="_blank"
              rel="noreferrer"
            >
              UMD undergraduate research resources ↗
            </a>

          </>

        ) : page === "Partnerships" ? (

          /* PARTNERSHIPS PAGE */

          <>

            <h1>Research beyond campus</h1>

            <p>
              Explore potential pathways to research through
              universities, industry and professional organizations.
              These are proposed partnership categories,
              not confirmed institutional partnerships.
            </p>

            <div className="cards">

              {[
                [
                  "Universities and National Laboratories",
                  "Discover summer research programs, national laboratory internships and cross-university collaboration."
                ],
                [
                  "Industry Research Teams",
                  "Explore applied research opportunities involving emerging technologies, engineering and innovation."
                ],
                [
                  "Professional Organizations",
                  "Discover fellowships, mentorship, conferences and research opportunities through professional societies."
                ]
              ].map(([title, description]) => (

                <article key={title}>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  <button
                    onClick={() => go("External programs")}
                  >
                    Browse external programs
                  </button>

                </article>

              ))}

            </div>

          </>

        ) : page === "Post opportunity" ? (

          /* RESEARCH OPPORTUNITY SUBMISSION PAGE */

          <>

            <h1>Post a research opportunity</h1>

            <p>
              Faculty and graduate researchers can use this
              form to describe potential research openings.
              Prototype submissions are stored locally
              in this browser.
            </p>

            <form

              onSubmit={e => {

                e.preventDefault();

                const d = new FormData(e.currentTarget);

                const x: Opportunity = {

                  id: crypto.randomUUID(),

                  title: String(d.get("title")),

                  kind: String(d.get("kind")),

                  field: String(d.get("field")),

                  description: String(d.get("description")),

                  pay: String(d.get("pay")),

                  status: "Unverified submission",

                  contact: String(d.get("contact") || ""),

                  url: String(d.get("url") || "")

                };

                const updated = [...items, x];

                I(updated);

                localStorage.setItem(
                  "items",
                  JSON.stringify(updated)
                );

                e.currentTarget.reset();

                N("Opportunity saved locally. View it in " + x.kind);

              }}

            >

              <label>

                Research project title

                <input
                  name="title"
                  placeholder="Enter project title"
                  required
                />

              </label>

              <label>

                Listing type

                <select name="kind">

                  {pages.slice(2, 6).map(v => (
                    <option key={v}>{v}</option>
                  ))}

                </select>

              </label>

              <label>

                Research discipline

                <input
                  name="field"
                  placeholder="Computer Science, Physics, etc."
                  required
                />

              </label>

              <label>

                Project description and qualifications

                <textarea
                  name="description"
                  placeholder="Describe the project, responsibilities, required skills and time commitment."
                  required
                />

              </label>

              <label>

                Compensation

                <select name="pay">
                  <option>Not specified</option>
                  <option>Paid</option>
                  <option>Unpaid</option>
                  <option>Varies</option>
                </select>

              </label>

              <label>

                Public contact email

                <input
                  type="email"
                  name="contact"
                  placeholder="researcher@umd.edu"
                />

              </label>

              <label>

                Laboratory or program website

                <input
                  type="url"
                  name="url"
                  placeholder="https://..."
                />

              </label>

              <button className="primary">
                Save opportunity
              </button>

              <p role="status">{notice}</p>

            </form>

          </>

        ) : (

          /* LABS, FACULTY, GRADUATE NETWORK,
             EXTERNAL PROGRAMS AND DASHBOARD */

          <>

            <h1>{page}</h1>

            <p>

              {page === "Dashboard"

                ? "Manage your saved research opportunities and application progress."

                : "Discover research opportunities and connections. Verify recruitment details directly before applying."

              }

            </p>

            <div className="filters">

              <input
                aria-label="Search opportunities"
                placeholder="Search by topic or keyword"
                value={q}
                onChange={e => Q(e.target.value)}
              />

              <select
                aria-label="Research discipline"
                value={field}
                onChange={e => F(e.target.value)}
              >

                {Array.from(
                  new Set([
                    "All",
                    field,
                    ...items.map(x => x.field)
                  ])
                ).map(v => (
                  <option key={v}>{v}</option>
                ))}

              </select>

              <select
                aria-label="Compensation"
                value={pay}
                onChange={e => Y(e.target.value)}
              >

                {[
                  "All",
                  "Paid",
                  "Unpaid",
                  "Varies",
                  "Not specified"
                ].map(v => (
                  <option key={v}>{v}</option>
                ))}

              </select>

            </div>

            {cards(visible)}

          </>

        )}

      </main>

      <footer>
        ResearchBridge · Student-led concept for accessible
        research discovery · Not an official UMD service
      </footer>

    </>

  );
}

createRoot(
  document.getElementById("root")!
).render(<App />);
