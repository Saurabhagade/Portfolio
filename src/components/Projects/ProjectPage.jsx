import React from "react";
import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaGooglePlay, FaApple } from "react-icons/fa";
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

export default function ProjectPage() {
  const navigate = useNavigate();

  return (
    <section className={styles.pageSection}>
      <Particle />
      <Container>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>
            My <span>Projects</span>
          </h1>
          <p className={styles.pageSub}>
            A collection of games I've designed, engineered, and shipped — from solo builds to team-led productions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {projects.map((p) => {
            const logo = resolveImage(p.icon);
            // find first available screenshot
            const firstScreenshotPath =
              p.gameDesignAndSystem?.image ||
              p.technicalImplementation?.image ||
              p.optimizationAchievements?.image ||
              p.playerExperienceSystems?.image ||
              p.monetizationAndAnalytics?.image;
            const firstScreenshot = resolveImage(firstScreenshotPath);

            return (
              <div
                key={p.id}
                className={styles.gridCard}
                onClick={() => navigate(`/project/${p.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && navigate(`/project/${p.id}`)}
                aria-label={`View details for ${p.tittle}`}
              >
                {/* Screenshot Banner */}
                {firstScreenshot && (
                  <div className={styles.gridCardImage}>
                    <img
                      src={firstScreenshot}
                      alt={`${p.tittle} screenshot`}
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <div className={styles.gridCardImageOverlay} />
                  </div>
                )}

                {/* Card Body */}
                <div className={styles.gridCardBody}>
                  <div className={styles.gridCardTop}>
                    {logo && (
                      <img
                        src={logo}
                        className={styles.gridCardLogo}
                        alt={`${p.tittle} logo`}
                      />
                    )}
                    <h3 className={styles.gridCardTitle}>{p.tittle}</h3>
                  </div>

                  <p className={styles.gridCardDesc}>{p.sortDescription}</p>

                  <div className={styles.gridCardFooter}>
                    <div className={styles.storeLinks} onClick={(e) => e.stopPropagation()}>
                      {p.playstoreLink && (
                        <a
                          href={p.playstoreLink}
                          className={styles.storeLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${p.tittle} on Google Play`}
                        >
                          <FaGooglePlay size={13} /> Android
                        </a>
                      )}
                      {p.appstoreLink && (
                        <a
                          href={p.appstoreLink}
                          className={styles.storeLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${p.tittle} on App Store`}
                        >
                          <FaApple size={13} /> iOS
                        </a>
                      )}
                    </div>

                    <button
                      className={styles.exploreBtn}
                      onClick={(e) => {
                        console.log(p.id);
                        e.stopPropagation();
                        navigate(`/project/${p.id}`);
                      }}
                      aria-label={`Explore ${p.tittle} details`}
                    >
                      Explore →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
