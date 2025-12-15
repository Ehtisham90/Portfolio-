import React from "react";
import styles from "./About.module.css";

const About = () => {
  const services = [
    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "Building responsive, pixel-perfect user interfaces that are fast and accessible. I turn designs into interactive reality.",
      tags: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
      icon: "⚙️",
      title: "Backend Engineering",
      description:
        "Creating robust server-side logic, safe APIs, and managing databases to ensure your application runs smoothly.",
      tags: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      icon: "🚀",
      title: "Full Stack Solutions",
      description:
        "Handling the entire development lifecycle from concept to deployment. I deliver complete, production-ready web applications.",
      tags: ["System Arch", "Deployment", "Optimization"],
    },
  ];

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>About Me</span>
          <h2 className={styles.title}>
            I Transform Complex Problems into <br />
            <span className={styles.highlight}>
              Simple, Beautiful Solutions
            </span>
            .
          </h2>
          <p className={styles.description}>
            I am a Full Stack Developer with a passion for building software
            that improves lives. Whether it's a small business website or a
            complex web application, I bring the same level of dedication and
            attention to detail to every project.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <div className={styles.tags}>
                {service.tags.map((tag, idx) => (
                  <span key={idx} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
