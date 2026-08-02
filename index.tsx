import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './src/components/Layout';
import { AboutPage } from './src/pages/AboutPage';
import { ContactPage } from './src/pages/ContactPage';
import { ExperienceDetail } from './src/pages/ExperienceDetail';
import { ExperiencePage } from './src/pages/ExperiencePage';
import { LandingPage } from './src/pages/LandingPage';
import { NotFoundPage } from './src/pages/NotFoundPage';
import { ProjectDetail } from './src/pages/ProjectDetail';
import { ProjectsPage } from './src/pages/ProjectsPage';
import { SkillsPage } from './src/pages/SkillsPage';
import './src/styles.css';

const App = () => (
  <BrowserRouter>
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/project/:name" element={<ProjectDetail />} />
        <Route path="/experience/:id" element={<ExperienceDetail />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  </BrowserRouter>
);

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(<StrictMode><App /></StrictMode>);
}
