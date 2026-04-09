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
        <div className="max-w-none text-muted text-lg">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">1. Standard Registration Fees</h2>
          <p className="mb-8 leading-relaxed">All registration fees and talent passes purchased for Trend Fusion India auditions and events are strictly <strong className="text-white">non-refundable</strong> and <strong className="text-white">non-transferable</strong>. Once a registration is successfully processed and the payment is complete, no refunds will be issued under any circumstances, including a participant&apos;s change of mind, inability to attend, or medical emergencies.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">2. Event Cancellation or Postponement</h2>
          <p className="mb-8 leading-relaxed">If Trend Fusion India is forced to cancel an event or audition entirely without rescheduling, all registered participants for that specific event will be offered a full refund. However, if an event is merely postponed, relocated within the same city, or rescheduled for administrative reasons, your registration will remain entirely valid for the new date/venue, and no refunds will be permitted.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">3. Disqualification Scenarios</h2>
          <p className="mb-8 leading-relaxed">Participants who are disqualified prior to or during the event for violating our Code of Conduct, failing to meet explicitly stated age/gender eligibility criteria, or providing falsified documents during registration will forfeit their registration status and will <strong className="text-white">not</strong> be eligible for any refunds.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">4. Failed Payments & Technical Issues</h2>
          <p className="mb-8 leading-relaxed">If your bank account is debited but your registration fails to generate a confirmation on our website due to technical errors, the deducted amount will typically be auto-refunded to your original method of payment by our gateway partner (Razorpay) within <strong className="text-white">5 to 7 business days</strong>. If the refund is still not credited after 7 business days, please contact us with your transaction ID or payment receipt.</p>

          <h2 className="text-2xl md:text-3xl font-display font-semibold text-gold mt-12 mb-4">5. Dispute Resolution</h2>
          <p className="mb-8 leading-relaxed">For any payment disputes, duplicate transactions, or refund-related inquiries, please contact our support team directly at <strong className="text-white">info@trendfusionindia.com</strong> before raising a chargeback with your bank. We aim to resolve all legitimate payment discrepancies within 48-72 hours.</p>
        </div>
      </div>
    </main>
  );
}
