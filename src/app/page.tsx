"use client";

import React from "react";
import Image from "next/image";
import HandLandmark from "./components/HandLandmark";
import styles from "./page.module.css";

// Editable variables
const CONTACT_EMAIL = "tooba.nawaz.art@gmail.com"; // Replace with Tooba's actual email if needed
const HERO_PRIMARY_ART = "/images/artwork-burgundy.jpg"; // Hand gesture study (darker, high-contrast)
const HERO_SECONDARY_ART = "/images/artwork-lavender.jpg"; // Sakura study (soft pastel)

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Decorative top hairline grid-line */}
      <div className={styles.topHairline}></div>

      {/* HEADER / NAVIGATION */}
      <header className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <div className={styles.logo}>
              <span className={styles.logoName}>Tooba Nawaz</span>
              <span className={styles.logoRole}>Illustrator & Annotator</span>
            </div>
            <nav className={styles.nav}>
              <button onClick={() => scrollToSection("portfolio")} className={styles.navLink}>
                Work
              </button>
              <button onClick={() => scrollToSection("landmark-viz")} className={styles.navLink}>
                Topology
              </button>
              <button onClick={() => scrollToSection("occlusion")} className={styles.navLink}>
                Precision
              </button>
              <button onClick={() => scrollToSection("about")} className={styles.navLink}>
                About
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.navCTA}>
                Apply Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>
            {/* Left Side: Typography & CTAs */}
            <div className={styles.heroInfo}>
              <span className={styles.eyebrow}>ANIME ILLUSTRATOR · VISUAL ANNOTATION</span>
              <h1 className={styles.heroTitle}>Tooba Nawaz</h1>
              <h2 className={styles.heroSubtitle}>Illustration with an eye for anatomical detail.</h2>
              <p className={styles.heroText}>
                Anime illustrator with a strong focus on visual precision, expressive anatomy, and detailed hand studies. Currently developing specialized knowledge in hand and finger landmark annotation for AI training.
              </p>
              <div className={styles.heroCTAs}>
                <button 
                  onClick={() => scrollToSection("portfolio")} 
                  className={styles.btnPrimary}
                  id="view-work-btn"
                >
                  View Work
                </button>
                <button 
                  onClick={() => scrollToSection("relevance")} 
                  className={styles.btnSecondary}
                  id="why-fit-btn"
                >
                  Why I Fit This Role
                </button>
              </div>
            </div>

            {/* Right Side: Editorial Layered Artwork */}
            <div className={styles.heroGallery}>
              <div className={styles.galleryInner}>
                {/* Secondary Image: Sakura (Lavender background) */}
                <div className={`${styles.imageFrame} ${styles.frameSecondary}`}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={HERO_SECONDARY_ART}
                      alt="Sakura traditional parasol study by Tooba Nawaz"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={styles.heroImage}
                      priority
                    />
                  </div>
                  <div className={styles.frameLabel}>
                    <span className={styles.number}>01 / 02</span>
                    <span className={styles.caption}>Sakura Study</span>
                  </div>
                </div>

                {/* Primary Image: Expression & Gesture (Burgundy hair) */}
                <div className={`${styles.imageFrame} ${styles.framePrimary}`}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={HERO_PRIMARY_ART}
                      alt="Expression and hand gesture character study by Tooba Nawaz"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={styles.heroImage}
                      priority
                    />
                  </div>
                  <div className={styles.frameLabel}>
                    <span className={styles.number}>02 / 02</span>
                    <span className={styles.caption}>Expression & Gesture Study</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className={styles.introSection}>
        <div className="container">
          <div className={styles.introContent}>
            <span className={styles.technicalTag}>OBSERVATION</span>
            <h3 className={styles.introHeading}>Built around observation.</h3>
            <p className={styles.introText}>
              Drawing anime characters requires more than rendering a finished image. It requires observing proportion, joint placement, gesture, perspective, overlap, and the small visual cues that make a pose believable. Those same observational skills form the foundation of precise landmark annotation.
            </p>
          </div>
        </div>
      </section>

      {/* WHY THIS WORK TRANSLATES */}
      <section className={styles.relevanceSection} id="relevance">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.technicalTag}>METHODOLOGY</span>
            <h3 className={styles.sectionTitle}>Why Illustration Translates to Annotation</h3>
          </div>
          
          <div className={styles.relevanceGrid}>
            <div className={styles.relevanceColumn}>
              <div className={styles.colIndex}>01</div>
              <h4>Visual Precision</h4>
              <p>
                Ability to work carefully with small anatomical details and maintain consistency across an illustration. Hand-drawn clean lineart demands sub-pixel level accuracy and visual restraint.
              </p>
            </div>
            
            <div className={styles.relevanceColumn}>
              <div className={styles.colIndex}>02</div>
              <h4>Hand & Finger Observation</h4>
              <p>
                Experience drawing expressive hand poses and understanding how fingers, joints, and gestures change under severe foreshortening, rotation, and complex perspectives.
              </p>
            </div>
            
            <div className={styles.relevanceColumn}>
              <div className={styles.colIndex}>03</div>
              <h4>Anatomy Awareness</h4>
              <p>
                Deep understanding of underlying skeletal structures, joint mechanics, bone length proportions, skin deformation, and how fingers behave relative to each other.
              </p>
            </div>
            
            <div className={styles.relevanceColumn}>
              <div className={styles.colIndex}>04</div>
              <h4>Detail & Consistency</h4>
              <p>
                Ability to inspect complex frames closely, notice microscopic anomalies, and perform precise structural adjustments without distorting surrounding proportions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HAND LANDMARK TOPOLOGY VISUALIZER */}
      <section className={styles.topologySection}>
        <div className="container">
          <div className={styles.sectionHeaderCentered}>
            <span className={styles.technicalTag}>LANDMARK TOPOLOGY</span>
            <h3 className={styles.sectionTitle}>Understanding the landmarks behind the gesture</h3>
            <p className={styles.sectionSubtitle}>
              Tooba has recently developed familiarity with the anatomical landmarks used when identifying hand and finger keypoints, including the wrist, MCP, PIP, DIP, fingertips, and thumb-specific joints.
            </p>
          </div>
          
          {/* Interactive SVG Hand Visualizer */}
          <HandLandmark />
        </div>
      </section>

      {/* THE WAY I LOOK AT A HAND SECTION */}
      <section className={styles.processSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.technicalTag}>WORKFLOW</span>
            <h3 className={styles.sectionTitle}>From gesture to landmark.</h3>
          </div>

          <div className={styles.processFlow}>
            <div className={styles.processStep}>
              <span className={styles.stepNum}>01</span>
              <div className={styles.stepContent}>
                <h4>Observe</h4>
                <p>Identify the overall hand pose, global orientation, dynamic gesture, plane direction, and visible anatomical structures.</p>
              </div>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.processStep}>
              <span className={styles.stepNum}>02</span>
              <div className={styles.stepContent}>
                <h4>Locate</h4>
                <p>Reason about structural relationships and pinpoint coordinates for the wrist, knuckles, finger joints, and key segments.</p>
              </div>
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.processStep}>
              <span className={styles.stepNum}>03</span>
              <div className={styles.stepContent}>
                <h4>Refine</h4>
                <p>Check alignment against foreshortening, verify relative distances, estimate occluded nodes, and validate joint constraints before completing placement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED STUDIES SECTION */}
      <section className={styles.portfolioSection} id="portfolio">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.technicalTag}>GALLERY & STUDIES</span>
            <h3 className={styles.sectionTitle}>Selected Studies</h3>
          </div>

          <div className={styles.studiesLayout}>
            {/* Study 01 */}
            <div className={styles.studyRow}>
              <div className={styles.studyImageCol}>
                <div className={styles.studyImageContainer}>
                  <Image
                    src={HERO_SECONDARY_ART}
                    alt="Sakura traditional parasol study detail"
                    width={500}
                    height={667}
                    className={styles.studyImage}
                  />
                </div>
              </div>
              <div className={styles.studyTextCol}>
                <div className={styles.studyTextInner}>
                  <span className={styles.studyIndex}>01 / Sakura & Lavender Study</span>
                  <h4>Delicate Composition & Tone</h4>
                  <p>
                    A soft character study focused on flowing hair, organic floral ornaments, white ribbons, and traditional parasol detailing. Demonstrates meticulous control over lineart width and clean pastel rendering.
                  </p>
                  <ul className={styles.specList}>
                    <li><span>Focus</span> Character Design & Silhouette Control</li>
                    <li><span>Line Weight</span> Fixed-width fine editorial strokes</li>
                    <li><span>Color</span> Low-contrast pastel palette</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Study 02 */}
            <div className={styles.studyRowReversed}>
              <div className={styles.studyImageCol}>
                <div className={styles.studyImageContainer}>
                  <Image
                    src={HERO_PRIMARY_ART}
                    alt="Expression and gesture study detail"
                    width={500}
                    height={889}
                    className={styles.studyImage}
                  />
                </div>
              </div>
              <div className={styles.studyTextCol}>
                <div className={styles.studyTextInner}>
                  <span className={styles.studyIndex}>02 / Expression & Gesture Study</span>
                  <h4>Anatomical Gesture & Perspective</h4>
                  <p>
                    A higher contrast study emphasizing expressive eyes and styled garments, featuring a character holding their hand up in a complex gesture. 
                  </p>
                  <div className={styles.highlightQuote}>
                    <p>
                      <strong>Anatomical Note:</strong> The prominently posed hands and fingers in this illustration serve as an excellent study for hand mapping. The fingers overlap naturally, and the joints (MCP, PIP, DIP, tips) align along correct anatomical arcs, illustrating Tooba's instinctive sensitivity to joint relationships.
                    </p>
                  </div>
                  <ul className={styles.specList}>
                    <li><span>Focus</span> Expression, Finger Alignment, and Gesture Dynamics</li>
                    <li><span>Visuals</span> Deep burgundy accents and sharp eye details</li>
                    <li><span>Hand Elements</span> Foreshortening on index, finger-joint perspective</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OCCLUDED / DIFFICULT POSES */}
      <section className={styles.occlusionSection} id="occlusion">
        <div className="container">
          <div className={styles.occlusionGrid}>
            <div className={styles.occlusionInfo}>
              <span className={styles.technicalTag}>OCCLUSION HANDLING</span>
              <h3 className={styles.occlusionHeading}>When the landmark isn&apos;t fully visible.</h3>
              <p className={styles.occlusionText}>
                Some poses do not present every joint clearly due to self-occlusion or objects blocking the line of sight. In these cases, accurate annotation depends on reading surrounding geometry, finger direction, bone length constraints, and visible joint relationships, rather than simply guessing or placing points on arbitrary pixels.
              </p>
              <div className={styles.occlusionPillGroup}>
                <div className={styles.occlusionPill}>
                  <span className={`${styles.pillIndicator} ${styles.indicatorVisible}`}></span>
                  <span>Visible Joint</span>
                </div>
                <div className={styles.occlusionPill}>
                  <span className={`${styles.pillIndicator} ${styles.indicatorInferred}`}></span>
                  <span>Inferred Position</span>
                </div>
                <div className={styles.occlusionPill}>
                  <span className={`${styles.pillIndicator} ${styles.indicatorVector}`}></span>
                  <span>Structural Vector</span>
                </div>
              </div>
            </div>

            {/* Conceptual SVG demonstrating joint inference */}
            <div className={styles.occlusionSchematic}>
              <div className={styles.schematicBox}>
                <div className={styles.gridBackdrop}></div>
                <svg viewBox="0 0 320 280" className={styles.schematicSvg}>
                  {/* Occlusion Barrier (Translucent Glass/Paper element) */}
                  <rect x="150" y="40" width="140" height="200" rx="4" fill="rgba(31, 23, 34, 0.05)" stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3 3"/>
                  <text x="220" y="230" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-monospace)">OCCLUSION BARRIER</text>
                  
                  {/* Finger joint bone trajectory */}
                  <path d="M 40,220 L 100,160 L 170,140 L 240,165" fill="none" stroke="rgba(31, 23, 34, 0.15)" strokeWidth="1.5"/>
                  <path d="M 100,160 L 170,140 L 240,165" fill="none" stroke="var(--accent-lavender)" strokeWidth="1.5" strokeDasharray="3 3"/>
                  
                  {/* Node 1: MCP (Visible) */}
                  <circle cx="40" cy="220" r="5" fill="var(--accent-plum)"/>
                  <text x="40" y="240" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-monospace)">MCP (05)</text>
                  
                  {/* Node 2: PIP (Visible - edge of barrier) */}
                  <circle cx="100" cy="160" r="5" fill="var(--accent-plum)"/>
                  <text x="95" y="145" textAnchor="end" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-monospace)">PIP (06)</text>
                  
                  {/* Vector Arrow pointing trajectory */}
                  <path d="M 105,158 L 135,149" fill="none" stroke="var(--accent-pink)" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="130" y="130" textAnchor="middle" fill="var(--accent-pink)" fontSize="9" fontFamily="var(--font-monospace)">Bone Trajectory</text>
                  
                  {/* Node 3: DIP (Occluded - Inferred) */}
                  <circle cx="170" cy="140" r="5" fill="none" stroke="var(--accent-pink)" strokeWidth="1.5" strokeDasharray="2 2"/>
                  <circle cx="170" cy="140" r="2" fill="var(--accent-pink)"/>
                  <text x="170" y="125" textAnchor="middle" fill="var(--accent-pink)" fontSize="9" fontFamily="var(--font-monospace)">DIP (07) INFERRED</text>
                  
                  {/* Node 4: Tip (Occluded - Inferred) */}
                  <circle cx="240" cy="165" r="5" fill="none" stroke="var(--accent-pink)" strokeWidth="1.5" strokeDasharray="2 2"/>
                  <circle cx="240" cy="165" r="2" fill="var(--accent-pink)"/>
                  <text x="240" y="188" textAnchor="middle" fill="var(--accent-pink)" fontSize="9" fontFamily="var(--font-monospace)">TIP (08) INFERRED</text>

                  {/* SVG Markers */}
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 10 5 L 0 8 z" fill="var(--accent-pink)"/>
                    </marker>
                  </defs>
                </svg>
                <div className={styles.schematicCaption}>
                  Fig 1.2: Anatomical extension vector mapping under occlusion
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY / WORKING PRINCIPLES */}
      <section className={styles.principlesSection}>
        <div className="container">
          <div className={styles.principlesDivider}></div>
          <div className={styles.principlesLayout}>
            <div className={styles.principlesHeader}>
              <span className={styles.technicalTag}>VALUES</span>
              <h3 className={styles.principlesHeading}>Principles of Precision</h3>
            </div>
            <div className={styles.principlesList}>
              <div className={styles.principleItem}>
                <span className={styles.principleNum}>I.</span>
                <div className={styles.principleText}>
                  <h5>Accuracy over approximation</h5>
                  <p>Placing coordinates on the true skeletal origin of the joint rather than approximating the center of skin curves.</p>
                </div>
              </div>
              <div className={styles.principleItem}>
                <span className={styles.principleNum}>II.</span>
                <div className={styles.principleText}>
                  <h5>Consistency across poses</h5>
                  <p>Maintaining identical structural depth relative to neighboring points, regardless of hand orientation or lighting shifts.</p>
                </div>
              </div>
              <div className={styles.principleItem}>
                <span className={styles.principleNum}>III.</span>
                <div className={styles.principleText}>
                  <h5>Anatomy before assumption</h5>
                  <p>Relying on joint range-of-motion constraints and kinematic limits when positioning landmarks on complex fingers.</p>
                </div>
              </div>
              <div className={styles.principleItem}>
                <span className={styles.principleNum}>IV.</span>
                <div className={styles.principleText}>
                  <h5>Careful handling of occlusion</h5>
                  <p>Projecting the most logical joint coordinates based on adjacent bone trajectories when points are hidden.</p>
                </div>
              </div>
              <div className={styles.principleItem}>
                <span className={styles.principleNum}>V.</span>
                <div className={styles.principleText}>
                  <h5>Review before submission</h5>
                  <p>Performing double-pass inspections at 200% zoom to verify coordinate offsets and topological alignment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TOoba SECTION */}
      <section className={styles.aboutSection} id="about">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutTextCol}>
              <span className={styles.technicalTag}>BIOGRAPHY</span>
              <h3 className={styles.aboutHeading}>About Tooba</h3>
              <p className={styles.aboutBody}>
                Tooba Nawaz is an anime illustrator who enjoys translating character, expression, gesture, and detail into carefully rendered artwork. Her illustration practice has developed a strong sensitivity to shape, proportion, anatomy, and visual relationships.
              </p>
              <p className={styles.aboutBody}>
                Alongside her art practice, she has been building familiarity with hand and finger landmark terminology, joint mapping systems, and annotation requirements relevant to machine learning training, combining artistic observation with annotation precision.
              </p>
            </div>
            
            <div className={styles.aboutInfoCard}>
              <div className={styles.cardHeader}>
                <h4>Applicant Details</h4>
              </div>
              <div className={styles.cardRow}>
                <span className={styles.rowLabel}>Candidate</span>
                <span className={styles.rowValue}>Tooba Nawaz</span>
              </div>
              <div className={styles.cardRow}>
                <span className={styles.rowLabel}>Primary Role</span>
                <span className={styles.rowValue}>Anime Illustrator — Contractor</span>
              </div>
              <div className={styles.cardRow}>
                <span className={styles.rowLabel}>Project Focus</span>
                <span className={styles.rowValue}>Hand/Finger Landmark Annotation</span>
              </div>
              <div className={styles.cardRow}>
                <span className={styles.rowLabel}>Target Partner</span>
                <span className={styles.rowValue}>micro1 AI Annotation Project</span>
              </div>
              <div className={styles.cardRow}>
                <span className={styles.rowLabel}>Primary Strengths</span>
                <span className={styles.rowValue}>Anatomical observation, lineart control, landmark mapping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL APPLICATION SECTION */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h3 className={styles.ctaHeading}>Ready to bring an illustrator&apos;s eye to precise annotation.</h3>
            <p className={styles.ctaText}>
              Careful observation, anatomical understanding, and consistency are skills Tooba already practices through illustration. She is ready to apply those strengths to high-quality visual annotation work.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.btnCTA} id="contact-btn">
              Contact Tooba
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div>
              <span className={styles.footerName}>Tooba Nawaz</span>
              <p className={styles.footerRole}>Anime Illustrator · Visual Annotation</p>
            </div>
            <div className={styles.footerRight}>
              <span className={styles.footerMeta}>Portfolio / Application — micro1 Anime Illustrator</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
