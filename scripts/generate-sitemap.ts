import fs from 'fs';
import path from 'path';
import { SERVICES_DATA, COURSES_DATA } from '../src/config/businessData.js';
import { FAQ_DATA } from '../src/components/FAQ.js';

// Base URL for the Studio domain
const BASE_URL = process.env.SITE_URL || 'https://deepikamakeupstudio.com';
const CURRENT_DATE = new Date().toISOString().split('T')[0];

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
}

function generateXmlSitemap(): string {
  const urls: SitemapUrl[] = [];

  // 1. Core Top-Level Routes & Section Hash Pages
  const mainPages = [
    { path: '', priority: '1.0', changefreq: 'daily' as const },
    { path: '#services', priority: '0.9', changefreq: 'weekly' as const },
    { path: '#academy', priority: '0.9', changefreq: 'weekly' as const },
    { path: '#gallery', priority: '0.8', changefreq: 'weekly' as const },
    { path: '#faq', priority: '0.8', changefreq: 'weekly' as const },
    { path: '#testimonials', priority: '0.7', changefreq: 'monthly' as const },
    { path: '#booking', priority: '0.9', changefreq: 'daily' as const },
    { path: '#contact', priority: '0.8', changefreq: 'monthly' as const },
  ];

  mainPages.forEach((p) => {
    urls.push({
      loc: `${BASE_URL}/${p.path}`,
      lastmod: CURRENT_DATE,
      changefreq: p.changefreq,
      priority: p.priority,
    });
  });

  // 2. Active Services Specific Dynamic Paths
  SERVICES_DATA.forEach((service) => {
    urls.push({
      loc: `${BASE_URL}/#services?service=${service.id}`,
      lastmod: CURRENT_DATE,
      changefreq: 'weekly',
      priority: service.popular ? '0.9' : '0.8',
    });
  });

  // 3. Academy Course Paths
  COURSES_DATA.forEach((course) => {
    urls.push({
      loc: `${BASE_URL}/#academy?course=${course.id}`,
      lastmod: CURRENT_DATE,
      changefreq: 'weekly',
      priority: '0.9',
    });
  });

  // 4. FAQ & Studio Policy Category Anchors
  const faqCategories = ['Bridal Packages', 'Cancellation & Policies', 'Academy & Certification', 'General'];
  faqCategories.forEach((cat) => {
    const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    urls.push({
      loc: `${BASE_URL}/#faq?category=${slug}`,
      lastmod: CURRENT_DATE,
      changefreq: 'monthly',
      priority: '0.7',
    });
  });

  // Build XML String
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
  xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9\n`;
  xml += `                            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n`;

  urls.forEach((url) => {
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(url.loc)}</loc>\n`;
    xml += `    <lastmod>${url.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${url.changefreq}</changefreq>\n`;
    xml += `    <priority>${url.priority}</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>\n`;
  return xml;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function writeSitemapFiles() {
  const sitemapXml = generateXmlSitemap();

  // Ensure public folder exists
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write to public/sitemap.xml
  const publicSitemapPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf-8');
  console.log(`[Sitemap Generator] Successfully generated ${publicSitemapPath}`);

  // Also write to dist/sitemap.xml if dist directory exists
  const distDir = path.join(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    const distSitemapPath = path.join(distDir, 'sitemap.xml');
    fs.writeFileSync(distSitemapPath, sitemapXml, 'utf-8');
    console.log(`[Sitemap Generator] Successfully copied to ${distSitemapPath}`);
  }
}

// Run immediately if executed directly
writeSitemapFiles();
