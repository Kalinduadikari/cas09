export const INTERESTS = [
  { id: 'early-access', label: 'Early access' },
  { id: 'collections', label: 'New collections' },
  { id: 'campaigns', label: 'Campaign updates' },
] as const;

export type SubscribeState = { status: 'idle' } | { status: 'success' } | { status: 'error'; message: string };
