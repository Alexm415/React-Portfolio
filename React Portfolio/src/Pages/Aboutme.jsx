import me from "../../../images/about-portrait.webp";
import CtaBand from "../components/CtaBand";
import Reveal from "../components/Reveal";

const facts = [
  { label: "Role", value: "Full stack developer" },
  { label: "Based in", value: "San Francisco" },
  { label: "Works with", value: "HTML, CSS, JavaScript, Node.js, React" },
];

const ventures = [
  {
    name: "Compupod SF",
    role: "Part owner",
    description:
      "Electronics repair in San Francisco for phones, computers, game consoles, and more.",
    address: "2433 Mission Street, San Francisco, CA 94110",
    links: [
      { label: "Email", href: "mailto:alex@compupodsf.com" },
      { label: "Website", href: "https://www.compupodsf.com/" },
      {
        label: "Google Maps",
        href: "https://www.google.com/maps/search/?api=1&query=Compupod+2433+Mission+St+San+Francisco+CA+94110",
      },
    ],
  },
];

function Aboutme() {
  return (
    <>
      <section className="container section about">
        <div className="about-frame">
          <img className="about-img" alt="Alexander Mena" src={me} width="1000" height="750" />
        </div>
        <div>
          <p className="eyebrow">About Me</p>
          <h1 className="page-title">Hello, my name is Alexander!</h1>
          <p className="lead">
            Born and raised in San Francisco. I love developing apps and
            websites. I&apos;m a highly motivated individual with a great
            understanding of both Front end development and Back end
            development. The languages I&apos;ve worked with are HTML, CSS,
            JavaScript, NodeJs, React and more. I am wanting to continue to
            learn more languages in this field. I&apos;m a team player and also
            enjoy working until the job is done.
          </p>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Reveal as="section" className="container section" aria-labelledby="ventures-title">
        <p className="eyebrow">Outside the portfolio</p>
        <h2 id="ventures-title" className="section-title">Other ventures</h2>
        <p className="muted">
          If you need to reach me about Compupod SF, this is the place.
        </p>
        <div className="ventures-grid">
          {ventures.map((v) => (
            <article className="venture-card" key={v.name}>
              {v.role ? <p className="card-date">{v.role}</p> : null}
              <h3 className="card-title">{v.name}</h3>
              <p className="card-text">{v.description}</p>
              {v.address ? <p className="venture-address">{v.address}</p> : null}
              {v.links?.length ? (
                <div className="hero-actions venture-actions">
                  {v.links.map((l, i) => (
                    <a
                      key={l.href}
                      className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Reveal>
      <CtaBand />
    </>
  );
}
export default Aboutme;
