const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

async function fetchJson(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured');
  }
  const url = `${API_BASE_URL.replace(/\/$/, '')}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API error: ${response.status}`);
  }
  return response.json();
}

export const shaktiApi = {
  getProjects: (params = '') => fetchJson(`/api/v1/projects/${params}`),
  getCompanyOverview: () => fetchJson('/api/v1/company/'),
  getTestimonials: () => fetchJson('/api/v1/testimonials/'),
  getPageSEO: (slug = 'home') => fetchJson(`/api/v1/seo/${slug}/`),
  submitEnquiry: (payload) =>
    fetchJson('/api/v1/enquiries/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
