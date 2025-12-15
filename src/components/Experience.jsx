import React from "react";
import styles from "./Experience.module.css";

const Experience = () => {
  return (
    <section id="experience" className={`section ${styles.experienceSection}`}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.card}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.role}>Full Stack Developer</h3>
                  <p className={styles.company}>Freelance & Self-Employed</p>
                </div>
                <div className={styles.duration}>2023 - Present</div>
              </div>

              <p className={styles.description}>
                Specializing in building scalable, user-centric web
                applications. Over the past 2 years, I have successfully
                delivered multiple high-impact projects, moving from concept to
                production-ready solutions for various clients.
              </p>

              <h4 className={styles.achievementsTitle}>🚀 Key Achievements</h4>
              <div className={styles.achievementsList}>
                <div className={styles.achievementItem}>
                  <strong>Enterprise HRMIS:</strong> Developed a complete HR
                  system using <em>Supabase, Next.js, and Shadcn/UI</em> for
                  streamlined employee management.
                </div>
                <div className={styles.achievementItem}>
                  <strong>English Learning App:</strong> Built an interactive
                  educational platform with <em>React & Tailwind CSS</em>{" "}
                  capable of tracking user progress.
                </div>
                <div className={styles.achievementItem}>
                  <strong>WhatsApp Clone:</strong> Engineered a real-time
                  messaging app using <em>Socket.io & Redux</em> to handle
                  instant communication.
                </div>
                <div className={styles.achievementItem}>
                  <strong>Hive Construction:</strong> Designed a modern B2B
                  portfolio site using <em>Node.js, Express & Bootstrap</em>.
                </div>
                <div className={styles.achievementItem}>
                  <strong>E-commerce Platform:</strong> Developed a full-stack
                  store with <em>MERN Stack & Redux</em> featuring secure
                  payments.
                </div>
                <div className={styles.achievementItem}>
                  <strong>Tech Blog:</strong> Built a high-performance blog
                  using <em>Next.js & MDX</em> for optimal SEO.
                </div>
              </div>

              <div className={styles.techStack}>
                <span className={styles.techTag}>React.js</span>
                <span className={styles.techTag}>Next.js</span>
                <span className={styles.techTag}>Node.js</span>
                <span className={styles.techTag}>Supabase</span>
                <span className={styles.techTag}>Redux</span>
                <span className={styles.techTag}>Socket.io</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
