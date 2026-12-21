import type { Metadata } from 'next';
import { CvDocument } from '@/components/CvDocument';

export const metadata: Metadata = {
  title: 'CV (uz) — Asilbek Otajonov',
  robots: { index: false, follow: false },
};

export default function CvUzPage() {
  return <CvDocument lang="uz" />;
}
