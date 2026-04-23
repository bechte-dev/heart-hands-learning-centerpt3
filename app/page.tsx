'use client';

import { useState } from 'react';

type TabKey =
  | 'home'
  | 'mission'
  | 'approach'
  | 'features'
  | 'gallery'
  | 'sources'
  | 'contact';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'mission', label: 'Mission' },
  { key: 'approach', label: 'Approach' },
  { key: 'features', label: 'Design Features' },
  { key: 'gallery', label: 'Photo Gallery' },
  { key: 'sources', label: 'Sources' },
  { key: 'contact', label: 'Contact' }
];

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/8613093/pexels-photo-8613093.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Children learning together in a bright classroom',
    caption: 'Learning together'
  },
  {
    src: 'https://images.pexels.com/photos/8422148/pexels-photo-8422148.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Preschool children working together at a table',
    caption: 'Shared classroom experiences'
  },
  {
    src: 'https://images.pexels.com/photos/5622416/pexels-photo-5622416.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Young child drawing with chalk outdoors',
    caption: 'Hands on outdoor creativity'
  },
  {
    src: 'https://images.pexels.com/photos/8535165/pexels-photo-8535165.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Teacher and children doing a classroom activity',
    caption: 'Support and active learning'
  }
];

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="container header-row">
          <div>
            <p className="eyebrow">Early Childhood (PreK-2)</p>
            <h1>Heart &amp; Hands Learning Center</h1>
            <p className="tagline">Where Belonging Meets Learning</p>
          </div>

          <nav className="nav-wrap" aria-label="Website tabs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={activeTab === tab.key ? 'tab-button active' : 'tab-button'}
                onClick={() => setActiveTab(tab.key)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section className="container content-area">
        {activeTab === 'home' && (
          <div className="stack-lg">
            <section className="hero-card">
              <div className="stack-md">
                <p className="section-label">School Overview</p>
                <h2>A simple early childhood school model centered on belonging and learning</h2>
                <p className="body-text">
                  This school is designed for an early childhood population in a
                  high-poverty urban community with an ELL-dominant population.
                </p>
              </div>
              <div className="hero-image-frame">
                <img
                  src="https://images.pexels.com/photos/8613093/pexels-photo-8613093.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Children learning together in a classroom"
                />
              </div>
            </section>

            <section className="info-grid">
              <article className="info-card">
                <p className="card-label">Target Population</p>
                <h3>Early Childhood (PreK-2)</h3>
              </article>
              <article className="info-card">
                <p className="card-label">Type of Community</p>
                <h3>High-poverty urban community and ELL-dominant population</h3>
              </article>
              <article className="info-card">
                <p className="card-label">Educational Approach</p>
                <h3>Reggio Emilia and Project Based Learning</h3>
              </article>
            </section>
          </div>
        )}

        {activeTab === 'mission' && (
          <section className="single-card stack-md">
            <p className="section-label">Mission Statement</p>
            <h2>Mission</h2>
            <p className="body-text mission-text">
              Heart &amp; Hands Learning Center is an early childhood school built on the
              belief that children learn best when they feel safe, seen, and supported.
              Serving a high poverty urban and ELL dominant community, the school focuses
              on belonging, emotional well being, inclusion, and meaningful hands-on
              learning experiences. Through strong relationships, family connection, and
              active learning, students build confidence, independence, and the skills they
              need to grow. Heart &amp; Hands Learning Center is a place where every child is
              met where they are and given the support they need to thrive.
            </p>
          </section>
        )}

        {activeTab === 'approach' && (
          <div className="stack-lg">
            <section className="single-card stack-md">
              <p className="section-label">Educational Approach</p>
              <h2>Reggio-Inspired, Project-Based Early Learning</h2>
              <p className="body-text">
                At Heart &amp; Hands Learning Center, our educational approach blends Reggio
                Emilia and Project Based Learning to create an early childhood environment
                where children feel safe, supported, and excited to learn. Reggio Emilia
                shapes our focus on relationships, belonging, emotional well being, and the
                belief that children are capable learners with strong potential. Project
                Based Learning brings learning to life through hands-on experiences that
                encourage children to explore, create, ask questions, and learn by doing.
              </p>
              <p className="body-text">
                Together, these models help create an environment where learning feels
                meaningful, active, and connected to the real world. Our approach supports a
                strong special education focus because it is built on meeting children where
                they are, understanding their individual needs, and creating an inclusive
                environment where all children have the support they need to grow. At Heart
                &amp; Hands Learning Center, we believe children learn best when they are
                known, valued, and given opportunities to build confidence, independence,
                and a love of learning.
              </p>
            </section>

            <section className="two-col-grid">
              <article className="detail-card stack-sm">
                <h3>Reggio Emilia</h3>
                <p className="body-text">
                  This model is based on the belief that children are capable, full of
                  potential, and learn through relationships with other people and the world
                  around them. It also values community, family involvement, and classroom
                  environments that support learning.
                </p>
              </article>

              <article className="detail-card stack-sm">
                <h3>Project Based Learning</h3>
                <p className="body-text">
                  This approach supports hands-on learning where students explore, create,
                  ask questions, and are actively involved in the learning process.
                </p>
              </article>
            </section>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="stack-lg">
            <section className="section-intro">
              <p className="section-label">Key Design Features</p>
              <h2>What shapes the school</h2>
            </section>

            <section className="feature-grid">
              <article className="feature-card stack-sm">
                <h3>Social Emotional Learning (SEL)</h3>
                <p className="body-text">
                  My school would prioritize social emotional learning by helping students
                  feel safe, supported, and understood. This is one of the most important
                  parts of my school because I believe children need to feel emotionally
                  secure before they can fully learn, grow, and become confident in
                  themselves. To me, SEL is not separate from academics. It is part of what
                  helps make learning possible.
                </p>
              </article>

              <article className="feature-card stack-sm">
                <h3>Access and Inclusion</h3>
                <p className="body-text">
                  Access and inclusion would be a major part of my school because I want it
                  to be a place where all students, including students with disabilities,
                  have the support they need to thrive. I want support to be built into the
                  classroom and I want teachers to meet each child where they are and see
                  them as capable.
                </p>
              </article>

              <article className="feature-card stack-sm">
                <h3>Project Based Learning</h3>
                <p className="body-text">
                  My school would also have a strong focus on project based learning because
                  I want students to learn through hands-on experiences that feel meaningful
                  and engaging. I want children to explore, create, ask questions, and be
                  actively involved in what they are learning.
                </p>
              </article>

              <article className="feature-card stack-sm">
                <h3>Belonging</h3>
                <p className="body-text">
                  Belonging is one of the most important features of my school because I
                  want every child to feel seen, valued, and known from the very beginning.
                  For me, belonging is not extra. It is the foundation of the whole school.
                </p>
              </article>
            </section>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="stack-lg">
            <section className="section-intro">
              <p className="section-label">Photo Gallery</p>
              <h2>Images that match the school vision</h2>
            </section>

            <section className="gallery-grid">
              {galleryImages.map((image) => (
                <figure className="gallery-card" key={image.src}>
                  <img src={image.src} alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </section>
          </div>
        )}

        {activeTab === 'sources' && (
          <div className="stack-lg">
            <section className="section-intro">
              <p className="section-label">Hyperlinked Sources</p>
              <h2>Research and reference links</h2>
            </section>

            <section className="two-col-grid">
              <article className="source-card stack-sm">
                <h3>Reggio Emilia</h3>
                <ul>
                  <li>
                    <a href="https://www.reggiochildren.it/en/reggio-emilia-approach/" target="_blank" rel="noreferrer">
                      Reggio Children - Reggio Emilia Approach
                    </a>
                  </li>
                  <li>
                    <a href="https://www.naeyc.org/resources/pubs/yc/nov2015/emergent-curriculum" target="_blank" rel="noreferrer">
                      NAEYC - Inspired by Reggio Emilia: Emergent Curriculum in Relationship-Driven Learning Environments
                    </a>
                  </li>
                </ul>
              </article>

              <article className="source-card stack-sm">
                <h3>Social Emotional Learning</h3>
                <ul>
                  <li>
                    <a href="https://casel.org/fundamentals-of-sel/what-does-the-research-say/" target="_blank" rel="noreferrer">
                      CASEL - What Does the Research Say?
                    </a>
                  </li>
                </ul>
              </article>

              <article className="source-card stack-sm">
                <h3>Project Based Learning</h3>
                <ul>
                  <li>
                    <a href="https://xqsuperschool.org/teaching-learning/project-based-learning-pbl/" target="_blank" rel="noreferrer">
                      XQ Institute - What Is Project-Based Learning?
                    </a>
                  </li>
                  <li>
                    <a href="https://www.pblworks.org/what-is-pbl" target="_blank" rel="noreferrer">
                      PBLWorks - What is PBL?
                    </a>
                  </li>
                  <li>
                    <a href="https://www.lucasedresearch.org/publication/project-based-learning-increases-science-achievement-in-elementary-schools-and-improves-social-and-emotional-learning/" target="_blank" rel="noreferrer">
                      Lucas Education Research - Project-Based Learning Increases Science Achievement in Elementary Schools and Improves Social and Emotional Learning
                    </a>
                  </li>
                </ul>
              </article>
            </section>
          </div>
        )}

        {activeTab === 'contact' && (
          <section className="contact-grid">
            <article className="single-card stack-md">
              <p className="section-label">Contact Us</p>
              <h2>Heart &amp; Hands Learning Center</h2>
              <p className="body-text">Use the form below to share a message.</p>
            </article>

            <form className="single-card form-card stack-sm">
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" placeholder="Your email" />
              </label>
              <label>
                Message
                <textarea rows={6} placeholder="Your message" />
              </label>
              <button type="button" className="submit-button">
                Send Message
              </button>
            </form>
          </section>
        )}
      </section>
    </main>
  );
}
