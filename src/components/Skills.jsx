import React from "react";
import styles from "./Skills.module.css";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Framer Motion",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: [
        "Node.js",
        "Express.js",
        "Supabase",
        "PostgreSQL",
        "MongoDB",
        "RESTful APIs",
        "JWT Auth",
      ],
    },
    {
      title: "Tools & DevOps",
      icon: "🛠️",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Vercel",
        "Figma",
        "NPM/Yarn",
      ],
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: [
        "Problem Solving",
        "Team Collaboration",
        "Agile",
        "Remote Work",
        "Time Management",
      ],
    },
  ];

  return (
    <section id="skills" className={`section ${styles.skillsSection}`}>
      <div className="container">
        <h2 className="section-title">Technical Arsenal</h2>
        <div className={styles.grid}>
          {skillCategories.map((category, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>{category.icon}</div>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>
              <div className={styles.skillList}>
                {category.skills.map((skill, idx) => (
                  <div key={idx} className={styles.skillBadge}>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
