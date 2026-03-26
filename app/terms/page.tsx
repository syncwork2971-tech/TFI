import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use | Trend Fusion India',
  description: 'Terms of Use for Trend Fusion India.',
};

export default function TermsPage() {
  return (
    <main className="bg-background min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-display text-4xl md:text-5xl text-white mb-12">Terms of Use</h1>
        <div className="prose prose-invert prose-gold max-w-none text-muted">
          <p>Please refer to our official documentation for the updated Terms of Use.</p>
        </div>
      </div>
    </main>
  );
}
