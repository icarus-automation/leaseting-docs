import type { Metadata } from 'next';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { Download } from 'lucide-react';
import { cn } from '@/lib/cn';
import { residenceCareAndroidUrl } from '@/lib/shared';

const description =
  'Get the Residence Care app to see your bills, send proof of payment and report repairs from your phone.';

export const metadata: Metadata = {
  title: 'Residence Care',
  description,
  alternates: { canonical: '/residence-care' },
};

const buttonClass = 'min-h-12 w-full gap-2 px-5 text-base sm:w-auto';

/** Where the invite and receipt emails send tenants to get the app. */
export default function ResidenceCarePage() {
  return (
    <div className="mx-auto flex w-full max-w-(--fd-layout-width) flex-1 flex-col gap-8 px-4 py-12 md:px-6 md:py-16">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-3xl font-semibold">Get the Residence Care app</h1>
        <p className="text-fd-muted-foreground">
          Residence Care is the app for tenants. See your bills, send proof of payment and report
          repairs from your phone.
        </p>
        <p className="text-fd-muted-foreground">
          Set your password from the invite in your email first, then sign in to the app with that
          email. No invite yet? Ask your property office.
        </p>
      </div>

      <div className="flex max-w-2xl flex-col gap-3 sm:flex-row">
        <a
          href={residenceCareAndroidUrl}
          className={cn(buttonVariants({ variant: 'primary' }), buttonClass)}
        >
          <Download className="size-5" aria-hidden />
          Download for Android
        </a>
        <button
          type="button"
          disabled
          className={cn(
            buttonVariants({ variant: 'outline' }),
            buttonClass,
            'border-dashed text-fd-muted-foreground disabled:opacity-100',
          )}
        >
          iPhone <span className="font-normal">Coming soon</span>
        </button>
      </div>
    </div>
  );
}
