import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-[var(--container)] flex-col justify-between px-[var(--gutter)] py-10">
      <p className="label border-t border-line pt-4">Error 404</p>
      <h1 className="text-display">Not found</h1>
      <div><Button href="/" variant="outline">Return home</Button></div>
    </main>
  );
}
