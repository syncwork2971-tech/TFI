import HeroSection from '@/components/home/HeroSection';
import AboutPreview from '@/components/home/AboutPreview';
import StatsBar from '@/components/home/StatsBar';
import CategoriesGrid from '@/components/home/CategoriesGrid';
import CitiesGrid from '@/components/home/CitiesGrid';
import VisionSection from '@/components/home/VisionSection';
import MediaLounge from '@/components/home/MediaLounge';
import UpdatesSection from '@/components/home/UpdatesSection';
import LogoStrip from '@/components/shared/LogoStrip';
import InlineRegForm from '@/components/registration/InlineRegForm';
import { siteConfig } from '@/lib/site.config';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <StatsBar />
      <CategoriesGrid />
      <CitiesGrid />

      {/* Main Registration Area on Homepage */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-4 uppercase tracking-wider">
              Secure Your Spotlight
            </h2>
            <p className="font-body text-xl text-muted max-w-2xl mx-auto font-light">
              Register in seconds for <span className="text-gold font-medium">Trend Fusion India 2026</span> and let your talent inspire the nation.
            </p>
          </div>
          <InlineRegForm />
        </div>
      </section>

      <VisionSection />
      <MediaLounge />

      {/* Media Partners Strip */}
      {siteConfig.mediaPartners.enabled && (
        <div className="py-12 bg-background border-y border-border">
          <div className="container mx-auto px-4 mb-8 text-center">
            <h4 className="font-accent tracking-widest text-gold text-sm uppercase">Official Media Partners</h4>
          </div>
          <LogoStrip items={siteConfig.mediaPartners.items} speed="normal" />
        </div>
      )}

      {/* Sponsors Strip */}
      {siteConfig.sponsors.enabled && (
        <div className="py-12 bg-surface">
          <div className="container mx-auto px-4 mb-8 text-center">
            <h4 className="font-accent tracking-widest text-gold text-sm uppercase">Our Sponsors</h4>
          </div>
          <LogoStrip 
            items={siteConfig.sponsors.items} 
            isStatic={true}
            noFade={true}
          />
        </div>
      )}

      <UpdatesSection />
    </>
  );
}
