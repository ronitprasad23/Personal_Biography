import { profileData } from '../data/profileData';
import { educationData } from '../data/educationData';
import { toolsData, coreSkillsData } from '../data/skillsData';
import { projectsData } from '../data/projectsData';
import { certificatesData, achievementsData } from '../data/certificatesData';
import { API_CONFIG, apiClient } from './apiConfig';

const unwrapList = (payload) => (Array.isArray(payload) ? payload : payload?.results || []);

/**
 * Follow DRF pagination links safely so tables with > PAGE_SIZE rows (e.g. skills = 34)
 * always load completely without missing items.
 */
async function fetchAllPages(initialEndpoint) {
  const firstPage = await apiClient.get(initialEndpoint);
  if (Array.isArray(firstPage)) return firstPage;

  const collected = [...(firstPage?.results || [])];
  let nextUrl = firstPage?.next || null;
  let guard = 0;

  while (nextUrl && guard < 10) {
    guard += 1;
    const relative = nextUrl.startsWith(API_CONFIG.baseUrl)
      ? nextUrl.slice(API_CONFIG.baseUrl.length)
      : nextUrl;
    const page = await apiClient.get(relative);
    collected.push(...(page?.results || []));
    nextUrl = page?.next || null;
  }

  return collected;
}

const localProjectByTitle = new Map(
  projectsData.map((p) => [p.title.toLowerCase().trim(), p])
);

/**
 * Normalize a Django project row so existing React ProjectCard & detail modal
 * consume live PostgreSQL data with zero UI redesign.
 */
function normalizeProject(item) {
  const title = item.title || item.project_title;
  const fallback = localProjectByTitle.get((title || '').toLowerCase().trim());
  const category = item.category || fallback?.category || 'Data Analytics';
  const type =
    item.type ||
    (category.toLowerCase().includes('business') ? 'business-analysis' : 'data-analytics');

  return {
    id: item.id,
    title,
    type,
    category,
    status: fallback?.status || (type === 'business-analysis' ? 'Practice Case Study' : ''),
    image: item.image_url || null,
    imageAlt: title,
    artworkVariant: item.artworkVariant || item.artwork_variant || fallback?.artworkVariant || '',
    description: item.description || fallback?.description || '',
    tags: item.tags || item.technologies || fallback?.tags || [],
    githubUrl: item.githubUrl || item.github_url || '',
    liveDemoUrl: item.liveDemoUrl || item.live_url || '',
    isPlaceholderLinks: false,
    details: fallback?.details || {},
  };
}

/**
 * Merge live PostgreSQL education row with existing semester SGPA & achievement metadata
 * so zero verified records disappear when hydrating from Django.
 */
function normalizeEducation(row) {
  const degreeText = `${row.degree || ''}${row.specialization ? ` – ${row.specialization}` : ''}`;
  const match = educationData.find((local) =>
    local.institution.toLowerCase() === (row.university || '').toLowerCase()
  );

  return {
    id: match?.id || `edu-${row.id}`,
    degree: degreeText || match?.degree || '',
    institution: row.university || match?.institution || '',
    period: row.period || match?.period || '',
    status: row.end_year && Number(row.end_year) <= new Date().getFullYear() ? 'Completed' : match?.status || 'Pursuing',
    description: row.description || match?.description || '',
    overallCgpa: row.cgpa !== null && row.cgpa !== undefined ? String(row.cgpa) : match?.overallCgpa || '',
    semesters: match?.semesters || [],
    achievements: match?.achievements || [],
    additionalQualifications: match?.additionalQualifications || [],
  };
}

/**
 * Group live PostgreSQL skills/tools rows back into the exact existing
 * Tools & Platforms (Categories A–C) and Core Skills UI structure.
 */
function normalizeSkills(rows) {
  const iconLookup = new Map();
  const descLookup = new Map();
  toolsData.forEach((group) => {
    group.items.forEach((item) => {
      iconLookup.set(`${group.category}|${item.name}`.toLowerCase(), item.icon);
      descLookup.set(`${group.category}|${item.name}`.toLowerCase(), item.description);
    });
  });
  coreSkillsData.forEach((group) => {
    group.skills.forEach((item) => {
      iconLookup.set(`${group.title}|${item.name}`.toLowerCase(), item.icon);
    });
  });

  const byCategory = new Map();
  rows.forEach((row) => {
    const key = (row.category || '').trim();
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key).push(row);
  });

  const nextTools = toolsData.map((group) => {
    const apiRows = byCategory.get(group.category);
    if (!apiRows?.length) return group;
    return {
      ...group,
      items: apiRows
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
        .map((r) => {
          const lookupKey = `${group.category}|${r.skill_name}`.toLowerCase();
          return {
            name: r.skill_name,
            description: descLookup.get(lookupKey) || r.proficiency_level || '',
            icon: iconLookup.get(lookupKey) || 'database',
          };
        }),
    };
  });

  const nextSkills = coreSkillsData.map((group) => {
    const apiRows = byCategory.get(group.title);
    if (!apiRows?.length) return group;
    return {
      ...group,
      skills: apiRows
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
        .map((r) => {
          const lookupKey = `${group.title}|${r.skill_name}`.toLowerCase();
          return {
            name: r.skill_name,
            icon: iconLookup.get(lookupKey) || 'target',
          };
        }),
    };
  });

  return { tools: nextTools, coreSkills: nextSkills };
}

function normalizeCertificate(row) {
  const fileUrl = row.file_url || null;
  const isPdf = fileUrl ? fileUrl.toLowerCase().endsWith('.pdf') : false;
  return {
    id: `cert-${row.id}`,
    title: row.certificate_name,
    issuer: row.issuing_organization || 'Issuing Organisation',
    date: row.issue_date || 'Add Completion Date',
    credentialId: row.credential_id || '',
    summary: row.description || '',
    fileType: fileUrl ? (isPdf ? 'PDF' : 'Image') : 'PDF / Image',
    previewUrl: fileUrl,
  };
}

function normalizeAchievement(row, index) {
  const match = achievementsData.find((a) =>
    (row.certificate_name || '').toLowerCase().includes(a.title.toLowerCase().slice(0, 18))
  );
  return {
    id: `ach-${row.id}`,
    title: row.certificate_name,
    result: match?.result || row.certificate_type || 'Achievement',
    year: row.issue_date ? String(row.issue_date).slice(0, 4) : match?.year || 'Verified',
    organization: row.issuing_organization || match?.organization || '',
    description: row.description || match?.description || '',
    accent: match?.accent || (index % 2 === 0 ? 'blue' : 'purple'),
  };
}

/**
 * Data access layer supporting:
 * - Instant synchronous local data (zero-flash rendering & safe offline fallback).
 * - Live Django REST Framework API hydration when VITE_API_BASE_URL is configured.
 */
export const portfolioService = {
  // Existing synchronous accessors
  getProfile: () => profileData,
  getEducation: () => educationData,
  getTools: () => toolsData,
  getSkills: () => coreSkillsData,
  getProjects: () => projectsData,
  getCertificates: () => certificatesData,
  getAchievements: () => achievementsData,

  // Live Django API accessors (/api/v1/...)
  isApiEnabled: () => API_CONFIG.isEnabled,

  fetchProfile: async () => apiClient.get('/profile/'),

  fetchEducation: async () => {
    const rows = await fetchAllPages('/education/');
    return rows.map(normalizeEducation);
  },

  fetchSkills: async () => {
    const rows = await fetchAllPages('/skills/');
    return normalizeSkills(rows);
  },

  fetchProjects: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const rows = await fetchAllPages(`/projects/${query ? `?${query}` : ''}`);
    return rows.map(normalizeProject);
  },

  fetchCertificates: async () => {
    const rows = await fetchAllPages('/certificates/?type=Certification');
    return rows.map(normalizeCertificate);
  },

  fetchAchievements: async () => {
    const rows = await fetchAllPages('/certificates/?type=Achievement');
    return rows.map(normalizeAchievement);
  },

  fetchExperience: async () => unwrapList(await apiClient.get('/experience/')),

  fetchSocialLinks: async () => unwrapList(await apiClient.get('/social-links/')),

  submitContactMessage: async ({ name, email, subject = 'Portfolio Inquiry', message, website = '' }) =>
    apiClient.post('/contact/', {
      sender_name: name,
      sender_email: email,
      subject,
      message,
      website,
    }),
};
