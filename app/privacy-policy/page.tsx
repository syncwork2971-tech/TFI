import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Trend Fusion India',
  description: 'Privacy Policy for Trend Fusion India.',
};

export default function PrivacyPolicy() {
  return (
    <main className="bg-background min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-display text-4xl md:text-5xl text-white mb-12">Privacy Policy</h1>
        <div className="max-w-none text-muted text-lg">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">1. Introduction</h2>
          <p className="mb-8 leading-relaxed">Welcome to Trend Fusion India. We value your privacy and are deeply committed to protecting your personal data. This Privacy Policy details how we handle, process, and protect your personal information when you visit our website, register for our events, and interact with our platform.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">2. Data We Collect</h2>
          <p className="mb-4 leading-relaxed">In order to provide our services and manage event registrations, we may collect, use, and store the following types of personal data:</p>
          <ul className="list-disc pl-6 mb-8 space-y-3 leading-relaxed">
            <li><strong className="text-white">Identity Data:</strong> Full name, age, date of birth, and gender.</li>
            <li><strong className="text-white">Contact Data:</strong> Email address, mobile/WhatsApp numbers, and city of residence.</li>
            <li><strong className="text-white">Media Data:</strong> Photographs, videos, and portfolio links submitted during the registration process.</li>
            <li><strong className="text-white">Financial Data:</strong> We do not store your credit/debit card numbers. All payments are securely processed and encrypted via our third-party payment gateway partner (Razorpay).</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">3. How We Use Your Data</h2>
          <p className="mb-4 leading-relaxed">We use your personal data exclusively for the following purposes:</p>
          <ul className="list-disc pl-6 mb-8 space-y-3 leading-relaxed">
            <li>To process your audition/event registrations and issue tickets.</li>
            <li>To communicate important updates, schedules, and changes regarding the events you have registered for.</li>
            <li>To evaluate candidates for the respective categories based on submitted media and profiles.</li>
            <li>For internal administrative, security, and record-keeping purposes.</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">4. Data Security & Sharing</h2>
          <p className="mb-8 leading-relaxed">We implement strict security measures to ensure your data is protected against unauthorized access or disclosure. We do not sell, trade, or rent your personal information to third parties. Your portfolio media and basic identity data may be shared strictly with our internal judging panels, official sponsors, and talent agencies associated with Trend Fusion India for auditing and casting purposes.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">5. Contact Us</h2>
          <p className="mb-8 leading-relaxed">If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us at <strong className="text-white">info@trendfusionindia.com</strong>.</p>
        </div>
      </div>
    </main>
  );
}
