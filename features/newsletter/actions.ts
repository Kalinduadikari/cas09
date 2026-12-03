'use server';

import { getNewsletterConfig } from '@/config/env';
import { subscribeToKlaviyo } from '@/lib/newsletter/klaviyo';
import { INTERESTS, type SubscribeState } from './types';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function subscribeAction(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // Honeypot: real people never fill this.
  if (formData.get('company')) return { status: 'success' };

  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return { status: 'error', message: 'Enter a valid email address.' };

  const allowed = INTERESTS.map((i) => i.id) as string[];
  const interests = formData.getAll('interests').map(String).filter((i) => allowed.includes(i));
  if (interests.length === 0) return { status: 'error', message: 'Choose at least one update.' };

  const config = getNewsletterConfig();
  if (!config) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[newsletter] No provider configured; accepted in development:', email, interests);
      return { status: 'success' };
    }
    return { status: 'error', message: 'Sign-ups are not open yet. Please try again soon.' };
  }

  try {
    await subscribeToKlaviyo({ ...config, email, interests });
    return { status: 'success' };
  } catch {
    return { status: 'error', message: 'We could not complete that. Please try again.' };
  }
}
