import type { Metadata } from 'next';
import { ExperienceDetail } from '../../../views/ExperienceDetail';
import { portfolioConfig } from '../../../store/portfolioData';

export const dynamicParams = false;

export const generateStaticParams = () => portfolioConfig.experience.map((job) => ({ id: job.id }));

const find = (id: string) => portfolioConfig.experience.find((job) => job.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const job = find(id);
  if (!job) return {};
  return {
    title: `${job.company}, ${job.title}`,
    description: job.desc,
    alternates: { canonical: `/experience/${job.id}` },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ExperienceDetail id={id} />;
}
