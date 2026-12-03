'use client';

import { useActionState } from 'react';
import { subscribeAction } from './actions';
import { INTERESTS, type SubscribeState } from './types';

const initial: SubscribeState = { status: 'idle' };

/** Compact early-access signup. Subscribes to every update type; the caption says which. */
export function NewsletterForm({ id = 'newsletter' }: { id?: string }) {
  const [state, action, pending] = useActionState(subscribeAction, initial);

  if (state.status === 'success') {
    return (
      <p role="status" className="label border-b border-line-strong py-3 text-center">CAS/09 — You&apos;re on the list</p>
    );
  }

  return (
    <form action={action} noValidate>
      <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
      <div className="flex items-center border-b border-line-strong transition-colors focus-within:border-fg">
        <input
          id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" required
          placeholder="Email address" aria-describedby={`${id}-status`}
          className="min-h-11 min-w-0 flex-1 bg-transparent text-base tracking-tight outline-none placeholder:text-muted"
        />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {INTERESTS.map((i) => <input key={i.id} type="hidden" name="interests" value={i.id} />)}
        <button type="submit" disabled={pending} aria-label="Join the early access list" data-cursor="Join" className="label min-h-11 min-w-11 text-lg transition-transform hover:translate-x-1 disabled:opacity-50">
          {pending ? '…' : '→'}
        </button>
      </div>
      <p id={`${id}-status`} role="status" aria-live="polite" className="mt-2 whitespace-nowrap text-center font-mono text-[0.625rem] uppercase tracking-[0.02em] text-muted sm:text-[0.6875rem] sm:tracking-[0.06em]">
        {state.status === 'error' ? state.message : INTERESTS.map((i) => i.label).join(' · ')}
      </p>
    </form>
  );
}
