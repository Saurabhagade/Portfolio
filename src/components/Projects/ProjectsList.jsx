import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { FaGooglePlay, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./Projects.module.css";

export default function ProjectsList() {
  const navigate = useNavigate();

  const sampleProjects = [
    {
      id: "detective-iq",
      logo:
        "https://play-lh.googleusercontent.com/NwByB-HJl5P0AJTb1Pe9xsx2UVpbsG-9ro1hiIYKW4EqsPoWwGszLCsS9Ry5WdG5dN1G=w480-h960-rw",
      title: "Detective IQ",
      short: "A puzzle-driven detective game with hundreds of brain-teasing cases.",
      screenshots: [
        "https://play-lh.googleusercontent.com/fvq-D1OZ8hzPj5fFEzOs6fRpPkTEtzHeUCzEMKzouLMHsS6c7aFCg4_xFFkspURozCTW89X6JRrlHDod_eKv=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/UW_khQK16PE6F6vgh4Cg-_mynguyLEe62GF_CAfw08dS3sqlbcrEoHiTSBNvtQToiFFFjjg4fLfo1QwjVd4I=w5120-h2880-rw",
      ],
      android:
        "https://play.google.com/store/apps/details?id=com.mindyourlogic.brain.test.logic.puzzle.detective.iq",
      ios: "",
    }
  ];

  return (
    <section className={styles.projectsSection}>
      <Container fluid className={styles.projectsContainer}>
        <Container>
          <Row className="mb-4">
            <Col>
              <h2 className="section-title">My Projects</h2>
              <p className="section-sub">
                A selection of games I've built — click Explore to view details.
              </p>
            </Col>
          </Row>

          <Row>
            <Col>
              <Swiper
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={24}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                  768: { slidesPerView: 2 },
                  1400: { slidesPerView: 2 }
                }}
              >
                {sampleProjects.map((p) => (
                  <SwiperSlide key={p.id} className={styles.swiperSlideFix}>
                    <article className={styles.projectCard}>
                      <div className={styles.projectCardInner}>
                        
                        <div className={styles.projectHeader}>
                          <img
                            src={p.logo}
                            className={styles.projectLogo}
                            alt={`${p.title} logo`}
                          />
                          <div className={styles.projectMeta}>
                            <h3 className={styles.projectTitle}>{p.title}</h3>
                            <p className={styles.projectShort}>{p.short}</p>
                          </div>
                        </div>

                        <div className={styles.projectScreenshots}>
                          <Swiper
                            modules={[Pagination, A11y]}
                            slidesPerView={1}
                            pagination={{ clickable: true }}
                          >
                            {p.screenshots.map((shot, idx) => (
                              <SwiperSlide key={idx}>
                                <div className={styles.screenshotWrapper}>
                                  <img
                                    src={shot}
                                    className={styles.screenshot}
                                    alt={`${p.title} screenshot ${idx + 1}`}
                                  />
                                </div>
                              </SwiperSlide>
                            ))}
                          </Swiper>
                        </div>

                        <div className={styles.projectFooter}>
                          <div>
                            {p.android && (
                              <a href={p.android} className={styles.storeLink} target="_blank" rel="noreferrer">
                                <FaGooglePlay size={20} /> Android
                              </a>
                            )}

                            {p.ios && (
                              <a href={p.ios} className={styles.storeLink} target="_blank" rel="noreferrer">
                                <FaApple size={20} /> iOS
                              </a>
                            )}
                          </div>

                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => navigate(`/project/${p.id}`)}
                          >
                            Explore →
                          </Button>
                        </div>

                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}
