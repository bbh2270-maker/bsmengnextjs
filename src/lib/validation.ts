import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const rfqFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  serviceRequired: z.string().min(1, 'Please select a service'),
  industry: z.string().min(1, 'Please select an industry'),
  workersNeeded: z.string().min(1, 'Please specify number of workers'),
  projectDuration: z.string().min(1, 'Please specify project duration'),
  projectLocation: z.string().min(2, 'Please specify project location'),
  startDate: z.string().min(1, 'Please select a start date'),
  details: z.string().optional(),
});

export const careerFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  trade: z.string().min(1, 'Please select your trade'),
  experience: z.string().min(1, 'Please specify years of experience'),
  currentLocation: z.string().min(2, 'Please specify your current location'),
  certifications: z.string().optional(),
  message: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type RFQFormData = z.infer<typeof rfqFormSchema>;
export type CareerFormData = z.infer<typeof careerFormSchema>;
