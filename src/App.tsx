import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import type { AudienceRole } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CommunitySection } from './components/CommunitySection';
import { ProblemOpportunitySection } from './components/ProblemOpportunitySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ProductExperienceSection } from './components/ProductExperienceSection';
import { TrustSection } from './components/TrustSection';
import { WaitlistSection } from './components/WaitlistSection';
import { Footer } from './components/Footer';
import { PreferencesDock } from './components/PreferencesDock';

function SchoolRideApp() {
  const [selectedRole, setSelectedRole] = useState<AudienceRole>('parent');

  const scrollToWaitlist = (role?: AudienceRole) => {
    if (role) {
      setSelectedRole(role);
    }
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0B1F3A] dark:bg-[#071324] dark:text-[#FAF7F2]">
      <Navbar onOpenWaitlist={() => scrollToWaitlist()} />
      <main>
        <HeroSection onOpenWaitlist={() => scrollToWaitlist()} />
        <CommunitySection onSelectRole={(role) => scrollToWaitlist(role)} />
        <ProblemOpportunitySection />
        <HowItWorksSection onOpenWaitlist={() => scrollToWaitlist()} />
        <ProductExperienceSection />
        <TrustSection />
        <WaitlistSection selectedRole={selectedRole} onRoleChange={setSelectedRole} />
      </main>
      <Footer />
      <PreferencesDock />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SchoolRideApp />
      </LanguageProvider>
    </ThemeProvider>
  );
}
