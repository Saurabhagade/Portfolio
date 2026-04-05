import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { FaGooglePlay, FaApple, FaArrowLeft } from "react-icons/fa";
import Particle from "../Particle";
import projects from "./projectDataList.json";
import styles from "./ProjectsList.module.css";

const resolveImage = (imagePath) => {
  if (!imagePath) return "";
  try {
    const parts = imagePath.split('ProjectImages/');
    if (parts.length > 1) {
      return require(`../../Assets/ProjectImages/${parts[1]}`);
    }
    return require(`${imagePath}`);
  } catch (err) {
    return "";
  }
};

const SECTION_CONFIG = {
  gameDesignAndSystem: {
    label: "🎮 Game Design & System",
    icon: "🎮",
  },
  technicalImplementation: {
    label: "⚙️ Technical Implementation",
    icon: "⚙️",
  },
  optimizationAchievements: {
    label: "🚀 Optimization & Achievements",
    icon: "🚀",
  },
  playerExperienceSystems: {
    label: "🧠 Player Experience Systems",
    icon: "🧠",
  },
  monetizationAndAnalytics: {
    label: "💰 Monetization & Analytics",
    icon: "💰",
  },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className={styles.detailSection}>
        <Container>
          <div className={styles.emptyState}>
            <h2>Project not found</h2>
            <p>The project you're looking for doesn't exist or has been removed.</p>
            <button className={styles.backBtn} onClick={() => navigate("/project")}>
              <FaArrowLeft size={13} /> Back to Projects
            </button>
          </div>
        </Container>
      </section>
    );
  }

  const logo = resolveImage(project.icon);
  const screenshots = [
    project.gameDesignAndSystem?.image,
    project.technicalImplementation?.image,
    project.optimizationAchievements?.image,
    project.playerExperienceSystems?.image,
    project.monetizationAndAnalytics?.image
  ].map(resolveImage).filter(Boolean);

  const sections = Object.entries(SECTION_CONFIG).map(([key, config]) => ({
    key,
    config,
    data: project[key],
  })).filter(({ data }) => data && (data.points?.length > 0 || resolveImage(data.image)));

  return (
    <section className={styles.detailSection}>
      <Particle />
      <Container>
        <button
          className={styles.backBtn}
          onClick={() => navigate("/project")}
          id={`back-btn-${id}`}
        >
          <FaArrowLeft size={13} /> Back to Projects
        </button>

        <div className={styles.detailHero}>
          {logo && (
            <img
              src={logo}
              alt={`${project.tittle} logo`}
              className={styles.detailLogo}
            />
          )}
          <div className={styles.detailHeroInfo}>
            <h1 className={styles.detailGameTitle}>{project.tittle}</h1>
            <p className={styles.detailDescription}>{project.sortDescription}</p>
            <div className={styles.detailStoreLinks}>
              {project.playstoreLink && (
                <a
                  href={project.playstoreLink}
                  className={styles.detailStoreBtn}
                  target="_blank"
                  rel="noreferrer"
                  id={`android-link-${id}`}
                >
                  <FaGooglePlay size={16} /> Google Play
                </a>
              )}
              {project.appstoreLink && (
                <a
                  href={project.appstoreLink}
                  className={styles.detailStoreBtn}
                  target="_blank"
                  rel="noreferrer"
                  id={`ios-link-${id}`}
                >
                  <FaApple size={16} /> App Store
                </a>
              )}
            </div>
          </div>
        </div>

        {screenshots.length > 0 && (
          <Row className="mb-5">
            {screenshots.map((shot, idx) => (
              <Col md={12 / Math.min(screenshots.length, 2)} key={idx} className="mb-3">
                <img
                  src={shot}
                  alt={`${project.tittle} screenshot ${idx + 1}`}
                  className={styles.detailBlockImg}
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              </Col>
            ))}
          </Row>
        )}

        {/* ---- Detail Sections ---- */}
        <Row>
          {sections.map(({ key, config, data }) => {
            const sectionImg = resolveImage(data.image);
            return (
              <Col md={12} key={key} className="mb-4" id={`section-${key}-${id}`}>
                <div className={styles.detailCard}>
                  <h2 className={styles.detailBlockTitle}>{config.label}</h2>

                  <Row>
                    <Col md={sectionImg ? 7 : 12}>
                      {data.points && data.points.length > 0 && (
                        <ul className={styles.detailPoints}>
                          {data.points.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </Col>

                    {sectionImg && (
                      <Col md={5}>
                        <img
                          src={sectionImg}
                          alt={`${config.label} visual`}
                          className={styles.detailBlockImg}
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      </Col>
                    )}
                  </Row>
                </div>
              </Col>
            );
          })}
        </Row>

        {sections.length === 0 && (
          <div className={styles.emptyState}>
            <p>Detailed breakdown coming soon.</p>
          </div>
        )}
      </Container>
    </section>
  );
}
