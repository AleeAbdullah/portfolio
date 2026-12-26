import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import BlogDeck from "@/src/components/home/BlogDeck";
import CopyEmail from "@/src/components/home/CopyEmail";
import { Empty, Experience, Flagship, Footer, NoteList, ProjectCards, SectionHead, email, otherProjects } from "@/src/components/home/sections";
import { formatDate, getNotes, getPosts } from "@/src/lib/content";
import { FEED_ALTERNATE } from "@/src/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/", types: FEED_ALTERNATE } };

export default async function Home() {
  const posts = getPosts().map(({ slug, title, summary, date, minutes, tags, draft, cover }) => ({ slug, title, summary, minutes, tags, draft, cover, date: formatDate(date) }));
  const notes = getNotes().slice(0, 4);

  return (
    <>
      <div className="hm-col">
        <section className="hm-sec hm-hero" aria-labelledby="hero-title">
          <p className="hm-kicker">
            Full-stack product engineer · Remote from Lahore
            <span className="hm-open"><span className="hm-now-dot" aria-hidden />Open to roles</span>
          </p>
          <h1 id="hero-title">Fewer manual steps for your team. <em>More reasons for customers to come&nbsp;back.</em></h1>
          <p className="hm-bio">
            Teams I&apos;ve worked with cut a three-day task to seven minutes and raised repeat orders by 25%.
            Five years across web and mobile, for companies and clients in the US, Africa and Pakistan.
            Open to remote roles and new client projects, and I work your hours.
          </p>
          <div className="hm-actions">
            <a href="#work" className="hm-btn hm-btn-primary">See my work <ArrowDown aria-hidden /></a>
            <a href="#contact" className="hm-btn">Get in touch</a>
            <a href="/cv.pdf" className="hm-btn">Resume</a>
          </div>
        </section>

        <section className="hm-sec" id="work" aria-labelledby="work-title">
          <SectionHead id="work-title" kicker="Work" title="Recent work, and what it changed" more={{ href: "/work", label: "All projects" }} />
          <Flagship />
          <ProjectCards items={otherProjects.slice(0, 3)} />
        </section>

        <section className="hm-sec" id="blog" aria-labelledby="blog-title">
          <SectionHead id="blog-title" kicker="Blog" title="The long version" more={posts.length ? { href: "/blog", label: "All posts" } : undefined} />
          {posts.length ? <BlogDeck posts={posts} /> : <Empty title="The first post is on its way.">Field notes below have the quick fixes until then.</Empty>}
        </section>

        <section className="hm-sec" id="field-notes" aria-labelledby="notes-title">
          <SectionHead id="notes-title" kicker="Field notes" title="Bugs and edge cases, one fix each" more={notes.length ? { href: "/field-notes", label: "All field notes" } : undefined} />
          <NoteList notes={notes} />
        </section>

        <section className="hm-sec" id="experience" aria-labelledby="experience-title">
          <SectionHead id="experience-title" kicker="Experience" title="From client apps to roofing software" />
          <Experience />
        </section>

        <section className="hm-sec hm-contact" id="contact" aria-labelledby="contact-title">
          <p className="hm-kicker">Contact</p>
          <h2 id="contact-title">Hiring, or stuck on a build?</h2>
          <p className="hm-bio">If you&apos;re hiring for a frontend or full-stack role, or you have a product that&apos;s stuck, email me. Questions about a post or a field note are welcome too.</p>
          <div className="hm-mail-row">
            <a className="hm-mail" href={`mailto:${email}`}>{email}</a>
            <CopyEmail email={email} />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
