import { portfolioConfig } from '../store/portfolioData';

/** Shows the photo set in portfolioConfig, or the KR card until there is one. */
export const Portrait = () =>
  portfolioConfig.photo ? (
    <img className="portrait" src={portfolioConfig.photo} alt={portfolioConfig.name} />
  ) : (
    <div className="ab-card ab-card--mark" aria-hidden="true">
      <span className="mono">{portfolioConfig.location}</span>
      <b>KR</b>
      <span className="mono">{portfolioConfig.role}</span>
    </div>
  );
