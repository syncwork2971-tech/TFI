import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | Trend Fusion India',
  description: 'Refund and Cancellation Policy for Trend Fusion India.',
};

export default function RefundPolicy() {
  return (
    <main className="bg-background min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-display text-4xl md:text-5xl text-white mb-12">Refund & Cancellation Policy</h1>
        <div className="prose prose-invert prose-gold max-w-none text-muted">
          <p>Please refer to our official documentation for the updated Refund and Cancellation Policy.</p>
        </div>
      </div>
    </main>
  );
}
