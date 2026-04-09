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
        <div className="max-w-none text-muted text-lg">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-8 leading-relaxed">By accessing, browsing, or registering for events on the Trend Fusion India website, you acknowledge that you have read, understood, and agree to be legally bound by these Terms of Use. If you do not agree with any part of these terms, you must not use our website or services.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">2. Registration and Eligibility</h2>
          <p className="mb-8 leading-relaxed">All participants must provide accurate, current, and complete information during the registration process. You must meet the specific age, gender, and background eligibility criteria strictly outlined for each category (e.g., Miss TFI, Mr. TFI, TFI Junior). Trend Fusion India reserves the right to immediately disqualify any participant found to have provided false or misleading information, without any refund.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">3. Event Rules and Professional Conduct</h2>
          <p className="mb-8 leading-relaxed">All participants, attendees, and guardians (for TFI Junior) are expected to conduct themselves professionally during all auditions, grooming sessions, and finale events. Any form of harassment, misconduct, inappropriate behavior, or unsportsmanlike conduct towards staff, judges, or other participants will result in immediate termination of participation and expulsion from the event without compensation or refund.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">4. Intellectual Property and Media Rights</h2>
          <p className="mb-8 leading-relaxed">By registering and participating in Trend Fusion India, you grant us an irrevocable, worldwide, royalty-free license to use your name, likeness, and any photographs, video, or audio recordings taken of you during the auditions and main events for promotional, marketing, broadcast, and social media purposes across all platforms.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">5. Modifications and Cancellations</h2>
          <p className="mb-8 leading-relaxed">Trend Fusion India reserves the right to modify the dates, venues, or structure of the auditions and main events due to unforeseen circumstances or administrative reasons. We also reserve the right to modify these Terms of Use at any time. Your continued use of the website following any changes constitutes your acceptance of the new terms.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">6. Contact Information</h2>
          <p className="mb-8 leading-relaxed">For any legal or administrative queries regarding these Terms of Service, please write to us at <strong className="text-white">info@trendfusionindia.com</strong>.</p>
        </div>
      </div>
    </main>
  );
}
