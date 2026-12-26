import { CareerSection } from '@/career/component/career-section.component';
import { ContactSection } from '@/contact/component/contact-section.component';
import { FleetStage } from '@/fleet/component/fleet-stage.component';
import { HeroSection } from '@/hero/component/hero-section.component';
import { MethodSection } from '@/method/component/method-section.component';
import { ProfileSchema } from '@/seo/component/profile-schema.component';
import { StatsSection } from '@/stats/component/stats-section.component';
import { WorkSection } from '@/work/component/work-section.component';

export default function HomePage() {
    return (
        <>
            <ProfileSchema />
            <main id="main" className="fleet-page">
                <FleetStage />
                <HeroSection />
                <WorkSection />
                <MethodSection />
                <StatsSection />
                <CareerSection />
                <ContactSection />
            </main>
        </>
    );
}
