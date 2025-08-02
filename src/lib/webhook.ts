import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration');
}

const supabase = createClient(supabaseUrl, supabaseKey);

interface CVSubmissionData {
  name: string;
  email: string;
  cv: File;
}

export class WebhookError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = 'WebhookError';
  }
}

export const submitCV = async (data: CVSubmissionData): Promise<void> => {
  // Get webhook URL from Supabase secrets
  const { data: secrets, error: secretError } = await supabase.rpc('get_secret', {
    secret_name: 'N8N_WEBHOOK_URL'
  });

  if (secretError || !secrets) {
    throw new WebhookError('Webhook configuration not found. Please contact support.');
  }

  const webhookUrl = secrets;

  // Validate webhook URL
  try {
    new URL(webhookUrl);
  } catch {
    throw new WebhookError('Invalid webhook configuration. Please contact support.');
  }

  // Validate file type
  if (data.cv.type !== 'application/pdf') {
    throw new WebhookError('Please upload a PDF file only');
  }

  // Validate file size (5MB limit)
  const maxSizeInBytes = 5 * 1024 * 1024;
  if (data.cv.size > maxSizeInBytes) {
    throw new WebhookError('File size must be less than 5MB');
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new WebhookError('Please enter a valid email address');
  }

  // Prepare form data
  const formData = new FormData();
  formData.append('Name', data.name.trim());
  formData.append('Email', data.email.trim().toLowerCase());
  formData.append('CV', data.cv);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      body: formData,
      mode: 'cors',
    });

    if (!response.ok) {
      throw new WebhookError(
        'Submission failed. Please try again later.',
        response.status
      );
    }
  } catch (error) {
    if (error instanceof WebhookError) {
      throw error;
    }
    
    // Network or other errors
    throw new WebhookError('Connection failed. Please check your internet connection and try again.');
  }
};