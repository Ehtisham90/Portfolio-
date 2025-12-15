import React, { useState } from "react";
import styles from "./Projects.module.css";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "English Language Learning",
      description:
        "A comprehensive platform for learning English with interactive lessons and progress tracking.",
      fullDescription:
        "An engaging web application designed to help users master the English language through structured lessons, audio-visual aids, and real-time quizzes. The platform tracks user progress and adapts to their learning curve.",
      tags: ["React.js", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      features: [
        "Interactive Vocabulary & Grammar Quizzes",
        "Progress Tracking Dashboard",
        "Audio Pronunciation Support",
        "Admin Panel for Content Management",
      ],
      link: "#",
    },
    {
      title: "HR Management System",
      description:
        "Enterprise-level HRMIS for efficient management of employee records, attendance, payroll, and recruitment.",
      fullDescription:
        "A robust Human Resource Management Information System built to streamline organizational processes. It handles everything from employee onboarding and attendance tracking to automated payroll generation and leave management.",
      tags: ["Next.js", "Supabase", "Tailwind CSS", "Shadcn/UI"],
      features: [
        "Automated Payroll Calculation",
        "Biometric Attendance Integration",
        "Employee Self-Service Portal",
        "Advanced Reporting & Analytics",
      ],
      link: "#",
    },
    {
      title: "Hive Construction",
      description:
        "A professional business website for a construction company showcasing portfolio projects and services.",
      fullDescription:
        "A modern, responsive website developed for Hive Construction to establish their online presence. It features a stunning project gallery, service details, and a seamless inquiry system for potential clients.",
      tags: ["React", "Bootstrap", "Node.js", "Express.js"],
      features: [
        "Dynamic Project Gallery",
        "Service Catalog with Details",
        "Contact Form with Email Integration",
        "Mobile-First Responsive Design",
      ],
      link: "#",
    },
    {
      title: "WhatsApp Clone",
      description:
        "Real-time messaging application replicating core WhatsApp features including instant messaging and socket connections.",
      fullDescription:
        "A real-time chat application that mimics the core functionality of WhatsApp. Built with Socket.io for instant bi-directional communication, it supports one-on-one chats, status updates, and online presence indicators.",
      tags: ["React", "Socket.io", "Node.js", "Redux"],
      features: [
        "Real-time Instant Messaging",
        "Online/Offline Status Indicators",
        "Message Read Receipts",
        "Clean, Familiar UI/UX",
      ],
      link: "#",
    },
    {
      title: "E-commerce Platform",
      description:
        "Full-featured online store with product management, shopping cart, and secure checkout integration.",
      fullDescription:
        "A scalable e-commerce solution supported by a powerful backend. Features include user authentication, product search & filtering, shopping cart functionality, and Stripe payment gateway integration. Designed for seamless user experience and high conversion rates.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux"],
      features: [
        "Product Search & Filtering",
        "Secure Payment Integration (Stripe)",
        "User Orders Dashboard",
        "Admin Panel for Inventory",
      ],
      link: "#",
    },
    {
      title: "Tech Blog Platform",
      description:
        "Modern content management system for tech articles with SEO optimization and markdown support.",
      fullDescription:
        "A high-performance blog platform built for speed and SEO. It supports markdown content authoring, syntax highlighting for code blocks, and dark mode. Fully optimized for search engines with dynamic sitemap generation.",
      tags: ["Next.js", "Tailwind CSS", "MDX", "Vercel"],
      features: [
        "SEO Optimized Architecture",
        "Dark/Light Mode Toggle",
        "Markdown Content Support",
        "Newsletter Subscription",
      ],
      link: "#",
    },
  ];

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = "hidden"; // Prevent scrolling
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = "auto"; // Restore scrolling
  };

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className={styles.tag}>
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleOpenModal(project)}
                  className={styles.link}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeButton} onClick={handleCloseModal}>
              &times;
            </button>
            <div className={styles.modalBody}>
              <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
              <p className={styles.modalSubtitle}>About this project</p>

              <p className={styles.description}>
                {selectedProject.fullDescription}
              </p>

              <h4 className={styles.sectionHeading}>Key Features</h4>
              <ul className={styles.featureList}>
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <h4 className={styles.sectionHeading}>Technologies Used</h4>
              <div className={styles.techStack}>
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className={styles.techItem}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.modalActions}>
                <a
                  href="https://github.com/Ehtisham90?tab=repositories"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
