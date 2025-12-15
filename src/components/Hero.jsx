import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroBackground}></div>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <div className={styles.badgeContainer}>
            <div className={styles.pulseDot}></div>
            <span className={styles.badgeText}>Available for Hire</span>
          </div>

          <span className={styles.greeting}>Hi, I'm</span>
          <h1 className={styles.name}>Ehtisham Ali</h1>

          <h2 className={styles.title}>
            Building Scalable Modern Web Apps with{" "}
            <strong className={styles.gradientText}>Clean Code</strong>.
          </h2>

          <p className={styles.description}>
            I specialize in building high-performance applications that look
            great and work perfectly. Helping businesses scale with robust Full
            Stack solutions using React, Next.js, and Node.js.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a
              href="/Ehtisham_CV.pdf"
              className="btn btn-outline"
              download="Ehtisham_Ali_CV.pdf"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.glowCircle}></div>
          <div className={styles.codeWindow}>
            <div className={styles.windowHeader}>
              <div className={`${styles.dot} ${styles.red}`}></div>
              <div className={`${styles.dot} ${styles.yellow}`}></div>
              <div className={`${styles.dot} ${styles.green}`}></div>
            </div>
            <div className={styles.codeContent}>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>1</span>
                <span>
                  <span className={styles.keyword}>const</span>{" "}
                  <span className={styles.function}>Developer</span>{" "}
                  <span className={styles.operator}>=</span> {"{"}
                </span>
              </div>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>2</span>
                <span style={{ paddingLeft: "1.5rem" }}>
                  name: <span className={styles.string}>"Ehtisham Ali"</span>,
                </span>
              </div>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>3</span>
                <span style={{ paddingLeft: "1.5rem" }}>
                  skills: [<span className={styles.string}>"React"</span>,{" "}
                  <span className={styles.string}>"Next.js"</span>],
                </span>
              </div>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>4</span>
                <span style={{ paddingLeft: "1.5rem" }}>
                  hardWorker: <span className={styles.keyword}>true</span>,
                </span>
              </div>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>5</span>
                <span>
                  <span className={styles.function}>problemSolver</span>:{" "}
                  <span className={styles.keyword}>true</span>
                </span>
              </div>
              <div className={styles.codeLine}>
                <span className={styles.lineNum}>6</span>
                <span>{"}"};</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
