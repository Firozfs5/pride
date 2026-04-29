import PageLayout from '../../components/layout/PageLayout';
import HeroSection from './HeroSection';
import StatsBar from './StatsBar';
import QuickLinks from './QuickLinks';
import CoursesPreview from './CoursesPreview';
import Testimonials from './Testimonials';
import NewsPreview from './NewsPreview';
import CTABanner from './CTABanner';

export default function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <StatsBar />
      <QuickLinks />
      <CoursesPreview />
      <Testimonials />
      <NewsPreview />
      <CTABanner />
    </PageLayout>
  );
}
