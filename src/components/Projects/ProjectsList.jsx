import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { FaGooglePlay, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./ProjectsList.module.css";
import projects from "./projectDataList.json";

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

export default function ProjectsList() {
  const navigate = useNavigate();

  return (
    <section className={styles.projectsSection}>
      <Container fluid className={styles.projectsContainer}>
        <Container>
          <Row className="mb-4">
            <Col>
              <h2 className="project-heading">
                My Recent <strong className="purple">Projects</strong>
              </h2>
              <p style={{ color: "rgba(220,190,255,0.7)", marginTop: "8px" }}>
                A selection of games I've shipped — click <em>Explore</em> to view full details.
              </p>
            </Col>
          </Row>

          <Row>
            <Col>
              <Swiper
                className={styles.outerSwiper}
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={24}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                  768: { slidesPerView: 2 },
                  1400: { slidesPerView: 2 },
                }}
              >
                {projects.map((p) => {
                  const logo = resolveImage(p.icon);
                  const screenshots = [
                    p.gameDesignAndSystem?.image,
                    p.technicalImplementation?.image,
                    p.optimizationAchievements?.image,
                    p.playerExperienceSystems?.image,
                    p.monetizationAndAnalytics?.image
                  ].map(resolveImage).filter(Boolean);

                  return (
                    <SwiperSlide key={p.id} className={styles.swiperSlideFix}>
                      <article className={styles.projectCard}>
                        <div className={styles.projectCardInner}>

                          <div className={styles.projectHeader}>
                            {logo && (
                              <img
                                src={logo}
                                className={styles.projectLogo}
                                alt={`${p.tittle} logo`}
                              />
                            )}
                            <div className={styles.projectMeta}>
                              <h3 className={styles.projectTitle}>{p.tittle}</h3>
                              <p className={styles.projectShort}>{p.sortDescription}</p>
                            </div>
                          </div>

                          {screenshots.length > 0 && (
                            <div className={styles.projectScreenshots}>
                              <Swiper
                                modules={[Pagination, A11y]}
                                slidesPerView={1}
                                pagination={{ clickable: true }}
                              >
                                {screenshots.map((shot, idx) => (
                                  <SwiperSlide key={idx}>
                                    <div className={styles.screenshotWrapper}>
                                      <img
                                        src={shot}
                                        className={styles.screenshot}
                                        alt={`${p.tittle} screenshot ${idx + 1}`}
                                      />
                                    </div>
                                  </SwiperSlide>
                                ))}
                              </Swiper>
                            </div>
                          )}

                          <div className={styles.projectFooter}>
                            <div className={styles.storeLinks}>
                              {p.playstoreLink && (
                                <a href={p.playstoreLink} className={styles.storeLink} target="_blank" rel="noreferrer">
                                  <FaGooglePlay size={14} /> Android
                                </a>
                              )}
                              {p.appstoreLink && (
                                <a href={p.appstoreLink} className={styles.storeLink} target="_blank" rel="noreferrer">
                                  <FaApple size={14} /> iOS
                                </a>
                              )}
                            </div>

                            <button
                              className={styles.exploreBtn}
                              onClick={() => navigate(`/project/${p.id}`)}
                            >
                              Explore →
                            </button>
                          </div>

                        </div>
                      </article>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}
