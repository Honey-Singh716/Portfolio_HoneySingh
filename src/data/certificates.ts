// src/data/certificates.ts
export type CertificateCategory =
  | 'Programming'
  | 'Databases'
  | 'AI & ML'
  | 'Cloud & Systems'
  | 'Web Development';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  issuedDate: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  accent: string;
  summary: string;
  skills: string[];
}

// Add future certificates to this array — grid columns, category filters,
// and pagination scale automatically as more entries are added.
export const certificates: Certificate[] = [
  {
    id: 'hackerrank-python-basic',
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    category: 'Programming',
    issuedDate: '08 Dec, 2026',
    credentialId: '52C1948E0C69',
    verifyUrl: 'https://www.hackerrank.com/certificates/iframe/52c1948e0c69',
    image: '/certificates/hackerrank-python-basic.png',
    accent: '#4f8ef7',
    summary:
      'Verified proficiency in core Python constructs including scalar types, control flow, modular functions, collections, and OOP fundamentals.',
    skills: ['Python', 'Data Structures', 'OOP', 'Problem Solving'],
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    category: 'Databases',
    issuedDate: '08 Dec, 2026',
    credentialId: 'AD4F9B8320EF',
    verifyUrl: 'https://www.hackerrank.com/certificates/iframe/ad4f9b8320ef',
    image: '/certificates/hackerrank-sql-basic.png',
    accent: '#22c55e',
    summary:
      'Verified skill certification covering relational queries, filtering, joins, aggregations, grouping, and structured data analysis.',
    skills: ['SQL', 'Joins', 'Aggregations', 'Relational Queries'],
  },
];
