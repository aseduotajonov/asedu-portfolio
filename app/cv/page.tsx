import type { Metadata } from 'next';
import { CvDocument } from '@/components/CvDocument';

export const metadata: Metadata = { title: 'CV — Asilbek Otajonov' };

export default function CvPage() {
  return <CvDocument lang="en" />;
}
