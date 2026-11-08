import { ContactSubmission, QuoteRequestSubmission, PageContent } from './types/content';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY && SUPABASE_URL.startsWith('http'));
}

/**
 * Standard Supabase REST API helper (native fetch, 0 dependency)
 */
async function supabaseFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ data: T | null; error: Error | null }> {
  if (!isSupabaseConfigured()) {
    return { data: null, error: new Error('Supabase is not configured') };
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    };

    if (options.method === 'POST') {
      headers['Prefer'] = 'return=representation';
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      ...options,
      headers: {
        ...headers,
        ...(options.headers as Record<string, string> || {}),
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      return { data: null, error: new Error(`Supabase error (${res.status}): ${errText}`) };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

/**
 * Save contact form submission to Supabase 'contacts' table
 */
export async function saveContactSubmission(submission: ContactSubmission) {
  if (!isSupabaseConfigured()) {
    console.log('[Supabase Demo Mode] Contact submission received:', submission);
    return { success: true, mode: 'local' };
  }

  const { data, error } = await supabaseFetch('contacts', {
    method: 'POST',
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      company: submission.company || null,
      subject: submission.subject || null,
      message: submission.message,
      created_at: new Date().toISOString(),
    }),
  });

  if (error) {
    console.error('[Supabase Error] Saving contact failed:', error.message);
    throw error;
  }

  return { success: true, data, mode: 'supabase' };
}

/**
 * Save quote request submission to Supabase 'quotes' table
 */
export async function saveQuoteSubmission(submission: QuoteRequestSubmission) {
  if (!isSupabaseConfigured()) {
    console.log('[Supabase Demo Mode] Quote submission received:', submission);
    return { success: true, mode: 'local' };
  }

  const { data, error } = await supabaseFetch('quotes', {
    method: 'POST',
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      company: submission.company || null,
      service_type: submission.serviceType || submission.serviceRequired || 'General',
      industry: submission.industry || null,
      workers_needed: submission.workersNeeded || null,
      project_duration: submission.projectDuration || null,
      project_location: submission.projectLocation || null,
      start_date: submission.startDate || null,
      scope_description: submission.scopeDescription || submission.details || 'No details provided',
      file_urls: submission.fileUrls || [],
      created_at: new Date().toISOString(),
    }),
  });

  if (error) {
    console.error('[Supabase Error] Saving quote failed:', error.message);
    throw error;
  }

  return { success: true, data, mode: 'supabase' };
}

/**
 * Fetch dynamic page content from Supabase 'pages' table (optional future CMS feature)
 */
export async function fetchSupabasePage(slug: string): Promise<PageContent | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { data, error } = await supabaseFetch<any[]>(`pages?slug=eq.${encodeURIComponent(slug)}&select=*`);

  if (error || !data || data.length === 0) {
    return null;
  }

  const row = data[0];
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    excerpt: row.excerpt,
    content: row.content,
    featuredImage: row.featured_image,
    date: row.created_at,
    modified: row.updated_at,
    seo: row.seo || {
      title: row.seo_title || row.title,
      description: row.seo_description || row.excerpt,
      canonical: row.canonical,
    },
  };
}
