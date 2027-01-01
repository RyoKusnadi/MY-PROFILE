'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import styles from './Skills.module.css';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      type: 'spring' as const,
      stiffness: 60,
    },
  }),
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.08 + 0.2,
    },
  }),
};

const categories = [
  {
    title: '💻 Programming Languages',
    skills: [
      '⚡️ Golang — Scalable backend services',
      '🐍 Python — Automation, scripting, data tasks',
    ],
  },
  {
    title: '🗃 Databases & Messaging',
    skills: [
      '🗄️ PostgreSQL — Relational data & transactions',
      '🗄️ MySQL — Relational data & transactions',
      '🚀 Kafka — Event streaming & messaging',
      '⚡️ Redis — Caching & pub/sub',
      '🔗 gRPC — Service-to-service RPC',
      '📦 Protobuf — Fast RPC serialization',
    ],
  },
  {
    title: '🧱 Infrastructure & DevOps',
    skills: [
      '🐳 Docker — Containerization & orchestration',
      '🔄 CI/CD — Automated deployment & testing',
      '🔎 CDC — Real-time sync & anomaly detection',
      '📊 Monitoring — Dashboards & alerting',
    ],
  },
  {
    title: '🧩 System Design',
    skills: [
      '🌍 Distributed Systems — Scalable, reliable services',
      '🧩 Microservices — Modular architecture',
      '🔒 Data Consistency — Idempotency, accuracy',
    ],
  },
  {
    title: '⚙️ Tools & Frameworks',
    skills: [
      '🛠️ Git, Postman, Insomnia, VS Code, IntelliJ',
      '🤖 Arduino — Automation & prototyping',
      '🔗 EDI, REST, SOAP — System integration',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={styles.header}
        >
          <h2 className={styles.title}>🛠 Skills & Expertise</h2>
          <p className={styles.subtitle}>
            My core technologies and tools:
          </p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={styles.skillsGrid}
        >
          {categories.map((cat, i) => (
            <motion.div
              className={styles.category}
              key={cat.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className={styles.categoryTitle}>{cat.title}</h3>
              <ul className={styles.skillList}>
                {cat.skills.map((skill, j) => (
                  <motion.li
                    key={skill}
                    custom={j}
                    variants={listItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    style={{ listStyle: 'disc', marginLeft: 18 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 