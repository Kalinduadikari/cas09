import 'server-only';

/** Klaviyo client-side subscription endpoint (public company id, no secret key needed). */
export async function subscribeToKlaviyo(opts: { companyId: string; listId: string; email: string; interests: string[] }): Promise<void> {
  const res = await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${encodeURIComponent(opts.companyId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', revision: '2024-10-15' },
    cache: 'no-store',
    body: JSON.stringify({
      data: {
        type: 'subscription',
        attributes: {
          custom_source: 'CAS.09 website',
          profile: { data: { type: 'profile', attributes: { email: opts.email, properties: { cas09_interests: opts.interests } } } },
        },
        relationships: { list: { data: { type: 'list', id: opts.listId } } },
      },
    }),
  });
  if (!res.ok) throw new Error(`Newsletter provider responded ${res.status}`);
}
