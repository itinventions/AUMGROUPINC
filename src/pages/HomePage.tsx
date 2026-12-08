import { PageMeta } from '../components/PageMeta';
import { HeroBanner } from '../components/home/HeroBanner';
import { BrandIntro } from '../components/home/BrandIntro';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { PrecisionSection } from '../components/home/PrecisionSection';
import { EditorialModelBanner } from '../components/home/EditorialModelBanner';
import { BestsellersSection } from '../components/home/BestsellersSection';
import { BrandBenefits } from '../components/home/BrandBenefits';
import { EditorialShowcase } from '../components/home/EditorialShowcase';
import { ClientTestimonials } from '../components/home/ClientTestimonials';
import { CustomJewellerySection } from '../components/home/CustomJewellerySection';
import { CertificationStrip } from '../components/home/CertificationStrip';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="AUM GROUP INC. | Timeless Luxury Jewellery & Craftsmanship"
        description="AUM GROUP INC. — Timeless jewellery for every generation. Natural & lab-grown diamonds, gemstones, gold, silver, and custom jewellery in Mumbai, India."
        canonicalPath="/"
      />
      <HeroBanner />
      <BrandIntro />
      <CategoriesSection />
      <PrecisionSection />
      <EditorialModelBanner />
      <BestsellersSection />
      <BrandBenefits />
      <EditorialShowcase />
      <ClientTestimonials />
      <CustomJewellerySection />
      <CertificationStrip />
    </>
  );
}
