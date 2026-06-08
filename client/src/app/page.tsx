import HeroSection from "@/components/sections/HeroSection";
import ProductSection from "@/components/sections/ProductSection";
import SizeChartSection from "@/components/sections/SizeChartSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import CTABanner from "@/components/sections/CTABanner";
import BillingSection from "@/components/sections/BillingSection";
import { getUiData } from "@/services/ui";
import Footer from "@/components/shared/Footert";

export default async function Home() {
  const uiData = await getUiData();
  const { banner, chart, productsCaption, specialty, footer } = uiData.data[0];
  // console.log(uiData.data[0]);

  return (
    <main className="bg-white min-h-screen font-sans">
      {/* 1. Hero */}
      <HeroSection banner={banner} />

      {/* 2. Products */}
      <ProductSection productsCaption={productsCaption?.title} />

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <hr className="border-gray-100" />
      </div>

      {/* 3. Size Chart */}
      <SizeChartSection chart={chart} />

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <hr className="border-gray-100" />
      </div>

      {/* 4. Why Us */}
      <WhyUsSection specialty={specialty} />

      {/* 5. CTA Banner */}
      <CTABanner />

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <hr className="border-gray-100" />
      </div>

      {/* 6. Billing + Cart (dynamic) */}
      <BillingSection />

      {/* Footer spacer */}
      <Footer logo={banner?.logo} footerInfo={footer} />
    </main>
  );
}
