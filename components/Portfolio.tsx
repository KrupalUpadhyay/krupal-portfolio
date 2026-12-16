'use client';

import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Bot,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Download,
  Expand,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Radar,
  ScanLine,
  Server,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  achievements,
  certifications,
  education,
  experience,
  interests,
  profile,
  projects,
  research,
  skills,
} from '@/data/content';
import { HeroOrbital } from './Visuals';

interface MediaPreview {
  eyebrow: string;
  title: string;
  src: string;
  alt: string;
  surface?: 'dark' | 'light';
  citationLabel?: string;
  citationUrl?: string;
}

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function SectionHead({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className="section-head"
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

function OrgLogo({
  logo,
  alt,
  size = 'lg',
}: {
  logo?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  if (!logo) return null;
  return (
    <span className={`org-logo-wrap ${size}`}>
      <img src={logo} alt={alt} className="org-logo" loading="lazy" />
    </span>
  );
}

export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null);
  const [activeMedia, setActiveMedia] = useState<MediaPreview | null>(null);

  const activeCert =
    activeCertIdx !== null ? certifications[activeCertIdx] : null;

  useEffect(() => {
    if (activeCertIdx === null && activeMedia === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCertIdx(null);
        setActiveMedia(null);
      } else if (activeCertIdx !== null && e.key === 'ArrowRight') {
        setActiveCertIdx((idx) =>
          idx === null ? null : (idx + 1) % certifications.length
        );
      } else if (activeCertIdx !== null && e.key === 'ArrowLeft') {
        setActiveCertIdx((idx) =>
          idx === null
            ? null
            : (idx - 1 + certifications.length) % certifications.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCertIdx, activeMedia]);

  return (
    <main>
      <header className="nav">
        <a
          className="brand"
          href="#home"
          aria-label={`${profile.name} — Home`}
        >
          {profile.brand}
          <span>.</span>
        </a>
        <button
          className="mobile-menu"
          type="button"
          onClick={() => setMenu((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={menu}
          aria-controls="primary-nav"
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="primary-nav" className={menu ? 'open' : ''}>
          {[
            ['About', '#about'],
            ['Work', '#work'],
            ['Research', '#research'],
            ['Experience', '#experience'],
            ['Education', '#education'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="availability"
          >
            <span className="pulse" />
            <img
              src={profile.affiliationLogo}
              alt={profile.affiliationName}
              className="hero-org-logo"
            />
            <span>M.TECH CPS · IIT JODHPUR</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
          >
            {profile.headlineLead}
            <em>{profile.headlineAccent}</em>
            {profile.headlineTail}
          </motion.h1>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <a className="button primary" href="#work">
              Explore my work <ArrowUpRight size={16} />
            </a>
            <a
              className="button ghost"
              href="/Krupal_Upadhyay_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View résumé <Download size={15} />
            </a>
          </motion.div>

          <div className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={15} /> Email
            </a>
          </div>
        </div>

        <div className="hero-art">
          <HeroOrbital avatarSrc={profile.avatar} avatarAlt={profile.name} />
          <div className="float-card fc-one">
            <span>FOCUS</span>
            <strong>Multimodal AI &amp; Agents</strong>
            <small>vLLM, QLoRA, LangGraph &amp; MCP</small>
          </div>
          <div className="float-card fc-two">
            <span>VISION &amp; SEARCH</span>
            <strong>CV &amp; Retrieval</strong>
            <small>YOLO, ByteTrack, FAISS &amp; LTR</small>
          </div>
          <div className="art-index">01 / ML ENGINEER PORTFOLIO</div>
        </div>

        <a className="scroll-cue" href="#about">
          <span /> Scroll to explore <ArrowDown size={14} />
        </a>
      </section>

      <section className="ticker" aria-label="Areas of focus">
        <div>
          {[
            'MULTIMODAL AI',
            'AI AGENTS & MCP',
            'COMPUTER VISION',
            'VLLM & QLORA',
            'RETRIEVAL & LTR',
            'FASTAPI',
            'PYTORCH',
            'RADAR / LIDAR',
            'MULTIMODAL AI',
            'AI AGENTS & MCP',
          ].map((x, i) => (
            <span key={i}>
              {x}
              <b>✳</b>
            </span>
          ))}
        </div>
      </section>

      <section className="section wrap" id="about">
        <SectionHead
          eyebrow="01 / ABOUT"
          title="Curiosity, engineered."
          copy="I work across multimodal AI, computer vision, and agentic LLM systems — turning research ideas and foundation models into reliable, benchmarked deployments."
        />
        <div className="interest-grid">
          {interests.map((it, i) => (
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="interest-card"
              key={it.n}
            >
              <span className="card-num">{it.n}</span>
              <div className="interest-icon">
                {[
                  <BrainCircuit key="bc" />,
                  <Server key="sv" />,
                  <ScanLine key="sl" />,
                  <Radar key="rd" />,
                ][i]}
              </div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <div className="tag-row">
                {it.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-dark" id="work">
        <div className="wrap">
          <SectionHead
            eyebrow="02 / SELECTED WORK"
            title="Systems built to ship."
            copy="Real-world systems across event-driven multimodal video reasoning, multi-tenant MCP/LangGraph agents, AI inference orchestration, and hybrid retrieval."
          />
          <div className="project-grid">
            {projects.map((p) => (
              <motion.article
                key={p.name}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={`project-card ${p.accent}`}
              >
                <div className="project-top">
                  <span>{p.num} / FEATURED PROJECT</span>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${p.name}`}
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
                <div className="project-graphic project-media">
                  <button
                    type="button"
                    className={`media-preview-btn${p.mediaSurface === 'light' ? ' media-preview-btn--light' : ''}`}
                    onClick={() =>
                      setActiveMedia({
                        eyebrow: `${p.num} / ${p.type}`,
                        title: p.name,
                        src: p.media,
                        alt: p.mediaAlt,
                        surface: p.mediaSurface,
                        citationLabel: p.citationLabel,
                      })
                    }
                    aria-label={`Expand ${p.name} visual`}
                  >
                    <img
                      src={p.media}
                      alt={p.mediaAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="media-pill">
                      <Expand size={11} /> Expand
                    </span>
                  </button>
                  <span className="media-citation">{p.citationLabel}</span>
                </div>
                <div className="project-body">
                  <span className="project-type">{p.type}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div className="tag-row">
                    {p.stack.map((s) => (
                      <span className="tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-foot">
                    <span>{p.note}</span>
                    {p.href ? (
                      <a href={p.href} target="_blank" rel="noreferrer">
                        View project <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="cert-link-pending">
                        Project link pending
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" id="research">
        <SectionHead
          eyebrow="03 / RESEARCH"
          title="Understanding the world through sensors."
          copy="Research interests spanning sparse radar perception and geometric LiDAR mapping for autonomous systems."
        />
        <div className="research-list">
          {research.map((r) => (
            <motion.article
              key={r.id}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="research-row"
            >
              <div className="research-visual research-media">
                <button
                  type="button"
                  className="media-preview-btn"
                  onClick={() =>
                    setActiveMedia({
                      eyebrow: `${r.id} / ${r.status}`,
                      title: r.title,
                      src: r.media,
                      alt: r.mediaAlt,
                      citationLabel: r.citationLabel,
                      citationUrl: r.citationUrl,
                    })
                  }
                  aria-label={`Expand ${r.title} visual`}
                >
                  <img
                    src={r.media}
                    alt={r.mediaAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="rv-live-tag">
                    {r.visual === 'radar' ? (
                      <>
                        <Radar size={12} /> 4D RADAR · VOD
                      </>
                    ) : (
                      <>
                        <ScanLine size={12} /> NEURAL LIDAR · KITTI
                      </>
                    )}
                  </span>
                  <span className="media-pill">
                    <Expand size={11} /> Expand
                  </span>
                </button>
                <a
                  className="media-citation"
                  href={r.citationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {r.citationLabel} <ExternalLink size={10} />
                </a>
              </div>
              <div className="research-content">
                <div className="research-meta">
                  <span>{r.id} / RESEARCH TRACK</span>
                  <span className="status-label">{r.status}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <ul>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-soft" id="experience">
        <div className="wrap">
          <SectionHead
            eyebrow="04 / EXPERIENCE"
            title="Practical, industrial experience."
            copy="Real-world engineering across industrial computer vision, deployed inference pipelines, conversational AI, and technical mentorship."
          />
          <div className="timeline timeline-wide">
            {experience.map((e) => (
              <motion.div
                key={e.role + e.org}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="timeline-item"
              >
                <span className="timeline-dot" />
                <div className="org-header">
                  <OrgLogo logo={e.logo} alt={e.logoAlt || e.org} size="lg" />
                  <div className="org-meta">
                    <time>{e.period}</time>
                    <h4>{e.role}</h4>
                    <strong>{e.org}</strong>
                    <small>{e.place}</small>
                    <p>{e.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" id="education">
        <SectionHead
          eyebrow="05 / EDUCATION"
          title="Academic foundations."
          copy="Graduate specialization in Cyber Physical Systems at IIT Jodhpur built on a strong computer engineering foundation."
        />
        <div className="education-grid">
          {education.map((e) => (
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="education-card"
              key={e.degree}
            >
              <div className="org-header">
                <OrgLogo logo={e.logo} alt={e.logoAlt || e.school} size="lg" />
                <div className="org-meta">
                  <time>{e.period}</time>
                  <h4>{e.degree}</h4>
                  <strong>{e.school}</strong>
                  <span className="edu-grade">{e.grade}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-soft" id="achievements">
        <div className="wrap">
          <SectionHead
            eyebrow="06 / RECOGNITION"
            title="Milestones that matter."
          />
          <div className="achievement-grid">
            {achievements.map((a) => (
              <motion.article
                key={a.title}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="achievement"
              >
                <div className="achievement-top">
                  <div className="achievement-icon">
                    {a.icon === 'gate' ? (
                      <GraduationCap />
                    ) : a.icon === 'rank' ? (
                      <Trophy />
                    ) : a.icon === 'trophy' ? (
                      <Trophy />
                    ) : (
                      <Bot />
                    )}
                  </div>
                  {a.logo && (
                    <OrgLogo
                      logo={a.logo}
                      alt={a.logoAlt || a.detail}
                      size="md"
                    />
                  )}
                </div>
                <strong>{a.metric}</strong>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
                {a.title === 'RoboFest 3.0' && (
                  <button
                    type="button"
                    className="achievement-proof"
                    onClick={() =>
                      setActiveMedia({
                        eyebrow: '06 / RECOGNITION',
                        title: 'RoboFest Gujarat 3.0 — Third Prize (₹5,00,000)',
                        src: '/certifications/robofest_me.jpeg',
                        alt: 'Krupal Upadhyay at RoboFest Gujarat 3.0 Grand Finale',
                      })
                    }
                  >
                    <Expand size={11} /> View award photo
                  </button>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="skills">
        <div className="wrap">
          <SectionHead
            eyebrow="07 / TOOLKIT"
            title="Tools I work with."
            copy="A practical toolkit across AI engineering, agentic orchestration, computer vision and software systems."
          />
          <div className="skills-grid">
            {skills.map((s, i) => (
              <div className="skill-group" key={s.group}>
                <div className="skill-head">
                  <span className="skill-icon">
                    {[
                      <Terminal key="tm" size={15} />,
                      <BrainCircuit key="bc" size={15} />,
                      <Server key="sv" size={15} />,
                      <Cpu key="cp" size={15} />,
                      <Bot key="bt" size={15} />,
                    ][i] ?? <Code2 size={15} />}
                  </span>
                  <h3>{s.group}</h3>
                </div>
                <div className="tag-row">
                  {s.items.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="certs" id="certifications">
            <div className="certs-head">
              <div>
                <span className="eyebrow">CONTINUOUS LEARNING</span>
                <h3>Certifications &amp; skill badges</h3>
              </div>
              <p className="certs-note">
                Verified skill badges, course certificates, and workshops —
                click any card to inspect the full certificate or open its
                verification link.
              </p>
            </div>

            <div className="cert-grid">
              {certifications.map((c, idx) => (
                <article className="cert-card" key={c.id}>
                  {c.image ? (
                    <button
                      type="button"
                      className={`cert-thumb${c.surface === 'dark' ? ' cert-thumb--dark' : ''}${c.fit === 'cover' ? ' cert-thumb--cover' : ''}`}
                      onClick={() => setActiveCertIdx(idx)}
                      aria-label={`Preview ${c.title} photo`}
                    >
                      <img
                        src={c.image}
                        alt={`${c.title} certificate`}
                        width={1080}
                        height={1080}
                        loading="lazy"
                      />
                      <span className="cert-zoom">
                        <Expand size={13} /> Preview
                      </span>
                    </button>
                  ) : (
                    <div className="cert-thumb cert-thumb-empty">
                      <Award size={32} strokeWidth={1.4} />
                      <span>{c.issuer}</span>
                      <small>PHOTO PENDING</small>
                    </div>
                  )}

                  <div className="cert-body">
                    <div className="cert-meta">
                      <span>
                        {c.id} · {c.issuer}
                      </span>
                      {c.date && <time>{c.date}</time>}
                    </div>
                    <h4>{c.title}</h4>
                    <div className="cert-actions">
                      {c.image ? (
                        <button
                          type="button"
                          className="cert-action-btn"
                          onClick={() => setActiveCertIdx(idx)}
                        >
                          <Expand size={12} /> View photo
                        </button>
                      ) : (
                        <span className="cert-link-pending">Photo pending</span>
                      )}
                      {c.url ? (
                        <a
                          className="cert-action-link"
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Verify <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className="cert-link-pending">
                          Certificate on file
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />
          <span className="eyebrow">08 / GET IN TOUCH</span>
          <h2>
            Building with AI agents or vision?
            <br />
            <em>Let&apos;s build something.</em>
          </h2>
          <p>
            Open to ML Engineering, Multimodal AI, Computer Vision, and Agentic
            LLM Systems roles, as well as research collaborations.
          </p>
          <a className="button primary" href={`mailto:${profile.email}`}>
            Start a conversation <ArrowUpRight size={16} />
          </a>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} />
              {profile.email}
            </a>
            <a href={`mailto:${profile.academicEmail}`}>
              <GraduationCap size={16} />
              {profile.academicEmail}
            </a>
            <span>
              <MapPin size={16} />
              Jodhpur, Rajasthan, India
            </span>
          </div>
        </div>
      </section>

      <footer className="footer wrap">
        <a className="brand" href="#home">
          KU<span>.</span>
        </a>
        <span>Designed &amp; built with curiosity.</span>
        <div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Krupal Upadhyay</small>
      </footer>

      {activeCert && activeCertIdx !== null && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCertIdx(null)}
        >
          <div
            className="cert-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-head">
              <div>
                <span className="eyebrow">
                  {activeCert.id} / {activeCert.issuer}
                  {activeCert.date ? ` · ${activeCert.date}` : ''}
                </span>
                <h3>{activeCert.title}</h3>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setActiveCertIdx(null)}
                aria-label="Close certificate preview"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className={`cert-modal-frame ${activeCert.image ? (activeCert.surface === 'dark' ? 'is-dark' : 'has-img') : ''}`}
            >
              {activeCert.image ? (
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  width={1080}
                  height={1080}
                />
              ) : (
                <div className="cert-thumb-empty">
                  <Award size={42} strokeWidth={1.3} />
                  <span>{activeCert.issuer}</span>
                  <small>1080×1080 PHOTO PENDING</small>
                </div>
              )}
            </div>

            <div className="cert-modal-foot">
              <div className="cert-modal-nav">
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertIdx(
                      (activeCertIdx - 1 + certifications.length) %
                        certifications.length
                    )
                  }
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <span>
                  {activeCertIdx + 1} / {certifications.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertIdx(
                      (activeCertIdx + 1) % certifications.length
                    )
                  }
                  aria-label="Next certificate"
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>

              {activeCert.url ? (
                <a
                  className="button primary"
                  href={activeCert.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open verification link <ExternalLink size={14} />
                </a>
              ) : (
                <span className="cert-link-pending">
                  Verification link pending
                </span>
              )}
            </div>
          </div>
        </div>
      )}
      {activeMedia && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
          onClick={() => setActiveMedia(null)}
        >
          <div
            className="cert-modal cert-modal--wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-head">
              <div>
                <span className="eyebrow">{activeMedia.eyebrow}</span>
                <h3>{activeMedia.title}</h3>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setActiveMedia(null)}
                aria-label="Close media preview"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className={`media-modal-frame${activeMedia.surface === 'light' ? ' is-light' : ''}`}
            >
              <img src={activeMedia.src} alt={activeMedia.alt} />
            </div>

            {activeMedia.citationLabel && (
              <div className="cert-modal-foot">
                <span className="cert-link-pending">
                  {activeMedia.citationLabel}
                </span>
                {activeMedia.citationUrl && (
                  <a
                    className="button primary"
                    href={activeMedia.citationUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open source repository <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
