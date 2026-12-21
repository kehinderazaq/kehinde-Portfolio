import type { Metadata } from 'next';
import { ProjectDetail } from '../../../views/ProjectDetail';
import { pageMetadata } from '../../../lib/site';
import { curatedProjects } from '../../../store/portfolioData';

export const dynamicParams = false;

export const generateStaticParams = () => curatedProjects.map((project) => ({ name: project.id }));

const find = (name: string) =>
  curatedProjects.find((item) => item.id.toLowerCase() === name.toLowerCase());

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const project = find(name);
  if (!project) return {};
  return pageMetadata(project.displayName, project.description, `/project/${project.id}`);
}

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return <ProjectDetail name={name} />;
}
