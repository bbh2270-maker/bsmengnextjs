export interface SEOData {
  title?: string | null;
  description?: string | null;
  canonical?: string | null;
  keywords?: string[];
  noIndex?: boolean;
  noFollow?: boolean;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  twitterImage?: string | null;
  schema?: Record<string, unknown> | null;
}

export interface PageContent {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  date?: string;
  modified?: string;
  seo?: SEOData;
  category?: string;
  metadata?: Record<string, unknown>;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  subject?: string;
  message: string;
  createdAt?: string;
}

export interface QuoteRequestSubmission {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceType?: string;
  serviceRequired?: string;
  industry?: string;
  workersNeeded?: string;
  projectDuration?: string;
  projectLocation?: string;
  startDate?: string;
  scopeDescription?: string;
  details?: string;
  fileUrls?: string[];
  createdAt?: string;
}
