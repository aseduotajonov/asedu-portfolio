import { expect, test } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { CvDocument } from '@/components/CvDocument';
import { buildCv } from '@/content/cv';
import { metadata as uzMetadata } from '@/app/cv/uz/page';
import { metadata as enMetadata } from '@/app/cv/page';

test('en CV shows name, four projects and three contact links', () => {
  render(<CvDocument lang="en" />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Asilbek Otajonov');
  for (const name of ['PrepNova', 'Shaxmat Polvon', 'Asha Market', 'Reja']) {
    expect(screen.getByText(name)).toBeInTheDocument();
  }
  expect(screen.getByRole('link', { name: 'aseducoder@gmail.com' })).toHaveAttribute('href', 'mailto:aseducoder@gmail.com');
  expect(screen.getByRole('link', { name: 't.me/Asilbek_Otajonov' })).toHaveAttribute('href', 'https://t.me/Asilbek_Otajonov');
  expect(screen.getByRole('link', { name: 'github.com/aseduotajonov' })).toHaveAttribute('href', 'https://github.com/aseduotajonov');
});

test('education and languages render their headings and no placeholder text', () => {
  const { container } = render(<CvDocument lang="en" />);
  const labels = buildCv('en').labels;
  expect(screen.getByRole('heading', { name: labels.education })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: labels.languages })).toBeInTheDocument();
  expect(container.textContent).not.toMatch(/TODO|placeholder/i);
});

test('uz CV uses Uzbek labels', () => {
  render(<CvDocument lang="uz" />);
  expect(screen.getByRole('heading', { name: buildCv('uz').labels.projects })).toBeInTheDocument();
});

test('live project links to its site; Reja has no link', () => {
  render(<CvDocument lang="en" />);
  expect(screen.getByRole('link', { name: /prepnova\.uz/i })).toHaveAttribute('href', 'https://prepnova.uz');
  const reja = screen.getByText('Reja').closest('li') as HTMLElement;
  expect(within(reja).queryAllByRole('link')).toHaveLength(0);
});

test('root element is .cv-page and carries the page language', () => {
  const { container } = render(<CvDocument lang="uz" />);
  const root = container.firstElementChild as HTMLElement;
  expect(root).toHaveClass('cv-page');
  expect(root).toHaveAttribute('lang', 'uz');
});

test('uz page is noindex, en page is not', () => {
  expect(uzMetadata.robots).toMatchObject({ index: false });
  expect(enMetadata.robots).toBeUndefined();
});

test('shows project bullets, tech line, skill groups and how-I-work', () => {
  render(<CvDocument lang="en" />);
  const cv = buildCv('en');
  expect(screen.getByText(cv.projects[0].bullets[0])).toBeInTheDocument();
  expect(screen.getByText(cv.projects[3].tech.join(", "))).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: cv.labels.skills })).toBeInTheDocument();
  for (const g of cv.skills) expect(screen.getByText(g.label)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: cv.labels.how })).toBeInTheDocument();
  expect(screen.getByText(cv.how[0])).toBeInTheDocument();
});

test('CV pages link to their own PDF download', () => {
  const { unmount } = render(<CvDocument lang="en" />);
  expect(screen.getByRole('link', { name: buildCv('en').labels.download })).toHaveAttribute('href', '/cv/Asilbek-Otajonov-CV-en.pdf');
  unmount();
  render(<CvDocument lang="uz" />);
  expect(screen.getByRole('link', { name: buildCv('uz').labels.download })).toHaveAttribute('href', '/cv/Asilbek-Otajonov-CV-uz.pdf');
});
