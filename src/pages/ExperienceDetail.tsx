import { Link, useParams } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconBriefcase } from '@tabler/icons-react';
import { portfolioConfig } from '../store/portfolioData';

export const ExperienceDetail = () => {
  const { id } = useParams();
  const experience = portfolioConfig.experience.find((item) => item.id === id);

  if (!experience) {
    return (
      <section className="empty-state">
        <p className="eyebrow">404 / Role not found</p>
        <h1>This part of the journey isn&apos;t here.</h1>
        <Link className="button" to="/experience"><IconArrowLeft size={18} /> Back to experience</Link>
      </section>
    );
  }

  const currentIndex = portfolioConfig.experience.findIndex((item) => item.id === experience.id);
  const nextExperience = portfolioConfig.experience[(currentIndex + 1) % portfolioConfig.experience.length];

  return (
    <article className="detail-page experience-detail">
      <header className="detail-hero">
        <div className="container">
          <Link className="back-link" to="/experience"><IconArrowLeft size={17} /> Back to journey</Link>
          <div className="detail-hero__meta"><span>{experience.dates}</span><span>{experience.company}</span></div>
          <h1>{experience.title}</h1>
        </div>
      </header>
      <div className="container detail-layout">
        <main>
          <section className="detail-lead">
            <p className="eyebrow">The role</p>
            <p>{experience.desc}</p>
          </section>
          <section className="detail-section">
            <p className="eyebrow">Areas of focus</p>
            <div className="focus-list">
              {experience.focus.map((focus, index) => (
                <div key={focus}><span>0{index + 1}</span><h2>{focus}</h2></div>
              ))}
            </div>
          </section>
          <section className="detail-section">
            <p className="eyebrow">Selected impact</p>
            <div className="impact-list">
              {experience.achievements.map((achievement, index) => (
                <article key={achievement}><span>0{index + 1}</span><p>{achievement}</p></article>
              ))}
            </div>
          </section>
        </main>
        <aside className="detail-aside">
          <IconBriefcase size={25} />
          <small>Organisation</small><strong>{experience.company}</strong>
          <small>Period</small><strong>{experience.dates}</strong>
          <small>Focus</small><div className="tag-list">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </aside>
      </div>
      <Link className="next-project" to={`/experience/${nextExperience.id}`}>
        <span><small>Next chapter</small><strong>{nextExperience.company}</strong></span><IconArrowRight size={26} />
      </Link>
    </article>
  );
};
