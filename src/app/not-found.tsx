import { ButtonLink, Logo } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 text-center">
      <Logo />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 text-muted">The link may be mistyped, or the page has moved.</p>
      </div>
      <ButtonLink href="/">Go home</ButtonLink>
    </div>
  );
}
