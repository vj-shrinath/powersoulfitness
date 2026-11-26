/**
 * Power Soul Fitness - SEO, AEO & GEO Comprehensive Audit Script
 * Analyzes Next.js 15 App Router codebase for Search Engine, Answer Engine,
 * and Generative Engine Optimization readiness.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const SRC_DIR = path.join(ROOT_DIR, 'src');

const chalk = {
  green: (t) => `\x1b[32m${t}\x1b[0m`,
  red: (t) => `\x1b[31m${t}\x1b[0m`,
  yellow: (t) => `\x1b[33m${t}\x1b[0m`,
  blue: (t) => `\x1b[34m${t}\x1b[0m`,
  cyan: (t) => `\x1b[36m${t}\x1b[0m`,
  bold: (t) => `\x1b[1m${t}\x1b[0m`,
  gray: (t) => `\x1b[90m${t}\x1b[0m`,
};

function runAudit() {
  console.log(chalk.bold(chalk.cyan('\n======================================================')));
  console.log(chalk.bold(chalk.cyan(' POWER SOUL FITNESS - SEO / AEO / GEO AUDIT TOOL')));
  console.log(chalk.bold(chalk.cyan('======================================================\n')));

  let score = 0;
  let totalPoints = 0;
  const issues = [];
  const wins = [];
  const aeoGeoTips = [];

  function evaluate(testName, passed, points, failMsg, winMsg) {
    totalPoints += points;
    if (passed) {
      score += points;
      wins.push(`[+${points}] ${chalk.green('✔')} ${testName}: ${winMsg}`);
    } else {
      issues.push(`[-${points}] ${chalk.red('✖')} ${testName}: ${failMsg}`);
    }
  }

  // 1. Root Layout & Global Metadata
  const layoutPath = path.join(SRC_DIR, 'app', 'layout.tsx');
  if (fs.existsSync(layoutPath)) {
    const layoutContent = fs.readFileSync(layoutPath, 'utf8');

    evaluate(
      'Metadata Base',
      layoutContent.includes('metadataBase'),
      5,
      'metadataBase is missing in layout.tsx. Required for resolving relative OpenGraph and canonical URLs.',
      'metadataBase configured (https://powersoulfitness.com)'
    );

    evaluate(
      'Title Template',
      layoutContent.includes('template:') && layoutContent.includes('%s'),
      5,
      'Title template (%s) missing in root layout. Helps uniform branding across pages.',
      'Title template configured with fallback'
    );

    evaluate(
      'Canonical Alternates',
      layoutContent.includes('alternates:') && layoutContent.includes('canonical:'),
      5,
      'Canonical URLs missing in root layout alternates config.',
      'Root canonical alternate defined'
    );

    evaluate(
      'OpenGraph Tags',
      layoutContent.includes('openGraph:') && layoutContent.includes('siteName:'),
      5,
      'OpenGraph metadata incomplete or missing in root layout.',
      'OpenGraph metadata configured'
    );

    evaluate(
      'Twitter Card Tags',
      layoutContent.includes('twitter:'),
      5,
      'Twitter Card tags (summary_large_image) missing in root layout. Crucial for social sharing.',
      'Twitter card metadata configured'
    );

    evaluate(
      'JSON-LD Structured Data',
      layoutContent.includes('application/ld+json'),
      10,
      'JSON-LD structured data script missing in root layout.',
      'JSON-LD root schema present'
    );

    if (layoutContent.includes('application/ld+json')) {
      evaluate(
        'Schema.org HealthClub/LocalBusiness Type',
        layoutContent.includes('HealthClub') || layoutContent.includes('ExerciseGym'),
        5,
        'Specific schema type HealthClub/ExerciseGym recommended for fitness centers.',
        'HealthClub schema type utilized'
      );

      evaluate(
        'Schema Geo Coordinates',
        layoutContent.includes('GeoCoordinates') && layoutContent.includes('latitude'),
        5,
        'GeoCoordinates missing in JSON-LD. Essential for Google Maps & Local Pack ranking.',
        'Accurate GeoCoordinates included'
      );

      evaluate(
        'Schema Opening Hours',
        layoutContent.includes('openingHoursSpecification'),
        5,
        'OpeningHoursSpecification missing in JSON-LD. AI engines need exact hours.',
        'OpeningHoursSpecification defined'
      );

      evaluate(
        'Schema PriceRange & Offers',
        layoutContent.includes('priceRange') || layoutContent.includes('makesOffer'),
        5,
        'priceRange or makesOffer missing in JSON-LD. Generative engines check this for membership queries.',
        'Price range / offers defined in schema'
      );

      evaluate(
        'Schema Founder Entity Link',
        layoutContent.includes('founder') || layoutContent.includes('Shiv Mapari'),
        5,
        'Founder (Shiv Mapari) not connected to HealthClub schema. Crucial for E-E-A-T and knowledge graphs.',
        'Founder entity connected to business schema'
      );
    }
  } else {
    issues.push(`layout.tsx not found at ${layoutPath}`);
  }

  // 2. Robots.txt
  const robotsPath = path.join(SRC_DIR, 'app', 'robots.ts');
  if (fs.existsSync(robotsPath)) {
    const robotsContent = fs.readFileSync(robotsPath, 'utf8');
    evaluate(
      'Robots.txt Implementation',
      robotsContent.includes('MetadataRoute.Robots') && robotsContent.includes('allow: \'/\''),
      5,
      'robots.ts is missing standard allow rules.',
      'Dynamic robots.ts correctly created with crawler access'
    );

    evaluate(
      'Robots Sitemap Reference',
      robotsContent.includes('sitemap:'),
      5,
      'robots.ts does not link to sitemap.xml.',
      'Sitemap link referenced in robots.ts'
    );

    const hasAiBotsNotice = robotsContent.includes('GPTBot') || robotsContent.includes('PerplexityBot');
    if (!hasAiBotsNotice) {
      aeoGeoTips.push('robots.ts allows all agents by default (*), but explicitly welcoming AI engines (GPTBot, PerplexityBot, ClaudeBot, Google-Extended) with generous rate limits improves GEO indexing speed.');
    }
  } else {
    issues.push('robots.ts not found.');
  }

  // 3. Sitemap.xml
  const sitemapPath = path.join(SRC_DIR, 'app', 'sitemap.ts');
  if (fs.existsSync(sitemapPath)) {
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const hasCoreRoutes = ['/services', '/about-us', '/contact', '/gallery'].every((r) =>
      sitemapContent.includes(r)
    );

    evaluate(
      'Sitemap Core Routes',
      hasCoreRoutes,
      5,
      'Sitemap is missing some core public pages.',
      'All core public routes included in sitemap'
    );
  } else {
    issues.push('sitemap.ts not found.');
  }

  // 4. Public Pages Metadata & Semantic HTML
  const pages = [
    { name: 'Home', path: path.join(SRC_DIR, 'app', '(public)', 'page.tsx') },
    { name: 'Services', path: path.join(SRC_DIR, 'app', '(public)', 'services', 'page.tsx') },
    { name: 'About Us', path: path.join(SRC_DIR, 'app', '(public)', 'about-us', 'page.tsx') },
    { name: 'Contact', path: path.join(SRC_DIR, 'app', '(public)', 'contact', 'page.tsx') },
    { name: 'Gallery', path: path.join(SRC_DIR, 'app', '(public)', 'gallery', 'page.tsx') },
  ];

  let pagesWithMetadata = 0;
  pages.forEach((p) => {
    if (fs.existsSync(p.path)) {
      const content = fs.readFileSync(p.path, 'utf8');
      if (content.includes('export const metadata') || content.includes('generateMetadata')) {
        pagesWithMetadata++;
      }
    }
  });

  evaluate(
    'Page-Specific Metadata',
    pagesWithMetadata === pages.length,
    10,
    `Only ${pagesWithMetadata}/${pages.length} public pages define custom metadata. Missing pages will use default titles.`,
    `All ${pages.length} public pages have dedicated metadata`
  );

  // 5. AEO & GEO Signals (Direct Answers, FAQ Schema, Information Density)
  let hasFaqSchema = false;
  let hasReviewsSchema = false;

  const publicDir = path.join(SRC_DIR, 'app', '(public)');
  function scanDir(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const f of files) {
      const fullPath = path.join(dir, f);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        scanDir(fullPath);
      } else if (f.endsWith('.tsx') || f.endsWith('.ts')) {
        const text = fs.readFileSync(fullPath, 'utf8');
        if (text.includes('FAQPage') || text.includes('Question') && text.includes('acceptedAnswer')) {
          hasFaqSchema = true;
        }
        if (text.includes('AggregateRating') || text.includes('ratingValue')) {
          hasReviewsSchema = true;
        }
      }
    }
  }
  scanDir(publicDir);
  scanDir(path.join(SRC_DIR, 'app'));
  scanDir(path.join(SRC_DIR, 'components'));

  evaluate(
    'AEO: FAQPage Structured Data',
    hasFaqSchema,
    10,
    'FAQPage schema missing! Answer Engines (Perplexity, ChatGPT, SGE) use FAQ schema for zero-click direct answers.',
    'FAQPage schema implemented for AI Answer Engines'
  );

  evaluate(
    'AEO/GEO: Server-Rendered Review Schema',
    hasReviewsSchema,
    10,
    'AggregateRating & Reviews schema missing. Client-side widget (SociableKIT) is not indexed by AI search crawlers without JSON-LD.',
    'Review & AggregateRating schema present for crawler indexing'
  );

  // Print results
  console.log(chalk.bold('--- WINS ---'));
  wins.forEach((w) => console.log(w));

  console.log('\n' + chalk.bold('--- HIGH-PRIORITY ACTION ITEMS ---'));
  if (issues.length === 0) {
    console.log(chalk.green('Outstanding! No critical technical gaps found.'));
  } else {
    issues.forEach((i) => console.log(i));
  }

  console.log('\n' + chalk.bold('--- AEO & GEO ENGINE OPTIMIZATION OPPORTUNITIES ---'));
  aeoGeoTips.forEach((tip) => console.log(`${chalk.yellow('💡')} ${tip}`));
  console.log(`${chalk.yellow('💡')} Include direct answers (40-60 words) immediately following question headers (e.g. "What are the gym timings?", "How to enroll in personal training?").`);
  console.log(`${chalk.yellow('💡')} Mention local geographical landmarks ("Opposite Limbi Lake", "Loni Road", "Near Lonar Crater") to trigger regional GEO citations.`);
  console.log(`${chalk.yellow('💡')} Anchor founder credentials ("Shiv Mapari, certified fitness coach") to boost Google E-E-A-T and LLM author authority.`);

  const percentage = Math.round((score / totalPoints) * 100);
  console.log(chalk.bold(chalk.cyan('\n------------------------------------------------------')));
  console.log(chalk.bold(` TOTAL READINESS SCORE: ${percentage}% (${score}/${totalPoints} pts)`));
  console.log(chalk.bold(chalk.cyan('------------------------------------------------------\n')));
}

runAudit();
