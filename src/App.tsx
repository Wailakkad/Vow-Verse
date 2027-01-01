import { useCallback, useEffect, useState } from 'react';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { AdminLoginPage } from './components/AdminLoginPage';
import { CollectionSection } from './components/CollectionSection';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { ProductDetailView } from './components/ProductDetailView';
import { CatalogFilter, ProductsCatalogView } from './components/ProductsCatalogView';
import {
  HowItWorksSection,
  PricingSection,
  QuestionsSection,
  StudioFooter,
  WhatGuestsSeeSection,
} from './components/StudioSections';
import { DesignId, InvitationDesign, PackageId } from './config/studio';
import { PublicStudioConfig } from './config/validation';

function normalizePathname(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned.length === 0 ? '/' : cleaned;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/',
  );
  const [envelopeState, setEnvelopeState] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [activeProduct, setActiveProduct] = useState<InvitationDesign | null>(null);
  const [openOrderFormOnOpen, setOpenOrderFormOnOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('signature');
  const [selectedDesignId, setSelectedDesignId] = useState<DesignId>('olive-seal');
  const [publicConfig, setPublicConfig] = useState<PublicStudioConfig>({
    whatsappConfigured: false,
    instagramUrl: null,
  });

  const navigate = useCallback((to: string, replace = false) => {
    const next = normalizePathname(to);
    if (typeof window !== 'undefined' && normalizePathname(window.location.pathname) !== next) {
      if (replace) {
        window.history.replaceState({}, '', next);
      } else {
        window.history.pushState({}, '', next);
      }
    }
    setPathname(next);
    window.scrollTo({ top: 0 });
  }, []);

  // Keep route state synced with browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isAdminRoute = pathname === '/admin' || pathname === '/admin/login';

  // Load safe public studio links (Instagram URL / WhatsApp availability) on public site
  useEffect(() => {
    if (isAdminRoute) return;
    let active = true;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PublicStudioConfig | null) => {
        if (active && data) {
          setPublicConfig({
            whatsappConfigured: Boolean(data.whatsappConfigured),
            instagramUrl: typeof data.instagramUrl === 'string' ? data.instagramUrl : null,
          });
        }
      })
      .catch(() => {
        // Keep safe defaults if config fetch is unavailable
      });
    return () => {
      active = false;
    };
  }, [isAdminRoute]);

  // Lock page scroll while envelope is sealed on public route only
  useEffect(() => {
    if (isAdminRoute) {
      document.body.style.overflow = '';
      return;
    }
    if (envelopeState !== 'open') {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0 });
    } else if (!catalogOpen && !activeProduct) {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isAdminRoute, envelopeState, catalogOpen, activeProduct]);

  // Escape key closes the topmost open overlay cleanly
  useEffect(() => {
    if (isAdminRoute) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (activeProduct) {
        setActiveProduct(null);
      } else if (catalogOpen) {
        setCatalogOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isAdminRoute, activeProduct, catalogOpen]);

  const handleStartOpen = useCallback(() => {
    setEnvelopeState((prev) => (prev === 'sealed' ? 'opening' : prev));
  }, []);

  const handleOpenComplete = useCallback(() => {
    setEnvelopeState('open');
  }, []);

  const handleSkip = useCallback(() => {
    setEnvelopeState('open');
  }, []);

  const handleReplay = useCallback(() => {
    setActiveProduct(null);
    setCatalogOpen(false);
    setEnvelopeState('sealed');
  }, []);

  const handleOpenProductPage = useCallback(
    (design: InvitationDesign, packageId?: PackageId, startWithForm = false) => {
      setSelectedDesignId(design.id);
      setSelectedPackageId(packageId ?? design.defaultPackageId);
      setOpenOrderFormOnOpen(startWithForm);
      setActiveProduct(design);
    },
    [],
  );

  const handleSeeAllDesigns = useCallback(() => {
    setCatalogFilter('all');
    setCatalogOpen(true);
  }, []);

  const handleSelectOfferFromPricing = useCallback((packageId: PackageId) => {
    setSelectedPackageId(packageId);
    setCatalogFilter(packageId);
    setCatalogOpen(true);
  }, []);

  const handleProductDesignChange = useCallback((designId: DesignId) => {
    setSelectedDesignId(designId);
  }, []);

  if (pathname === '/admin/login') {
    return (
      <AdminLoginPage
        onSuccess={() => navigate('/admin', true)}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (pathname === '/admin') {
    return (
      <AdminDashboardPage
        onRequireLogin={() => navigate('/admin/login', true)}
        onBackHome={() => navigate('/')}
      />
    );
  }

  return (
    <main className="paper-linen relative min-h-[100svh] w-full text-[#22291D]">
      {/* Complete landing page stays mounted beneath the envelope for zero-latency reveal */}
      <CollectionSection
        onOpenDemo={(design) => handleOpenProductPage(design, design.defaultPackageId, false)}
        onSelectOrder={(design) => handleOpenProductPage(design, design.defaultPackageId, true)}
        onSeeAllDesigns={handleSeeAllDesigns}
        onReplayEnvelope={handleReplay}
        envelopeRevealed={envelopeState === 'open'}
      />

      <WhatGuestsSeeSection />
      <HowItWorksSection />
      <PricingSection onSelectPackage={handleSelectOfferFromPricing} />
      <QuestionsSection />
      <StudioFooter instagramUrl={publicConfig.instagramUrl} />

      {/* Full-viewport skippable olive envelope opening */}
      {envelopeState !== 'open' && (
        <EnvelopeOpening
          isOpening={envelopeState === 'opening'}
          onStartOpen={handleStartOpen}
          onOpenComplete={handleOpenComplete}
          onSkip={handleSkip}
        />
      )}

      {/* Full-screen All Designs / Products page with package offer filtering */}
      <ProductsCatalogView
        isOpen={catalogOpen}
        activeFilter={catalogFilter}
        onFilterChange={setCatalogFilter}
        onClose={() => setCatalogOpen(false)}
        onSelectDesign={(design, packageId) => handleOpenProductPage(design, packageId, false)}
      />

      {/* Full-screen Product Details Page (left: description/details/order form, right: demo video) */}
      <ProductDetailView
        design={activeProduct}
        onClose={() => setActiveProduct(null)}
        onDesignChange={handleProductDesignChange}
        initialPackageId={selectedPackageId}
        onPackageChange={setSelectedPackageId}
        openOrderInitially={openOrderFormOnOpen}
      />
    </main>
  );
}
