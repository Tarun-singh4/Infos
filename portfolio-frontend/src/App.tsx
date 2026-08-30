import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AccessibleNav } from "@/components/navigation/AccessibleNav";
import { SoundProvider } from "@/context/SoundContext";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/layout/PageTransition";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { IntroOverlay } from "@/components/intro/IntroOverlay";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { RouteLoadingFallback } from "@/components/layout/RouteLoadingFallback";

import MapScene from "@/scenes/Map/MapScene";
const OriginScene = lazy(() => import("@/scenes/Origin/OriginScene"));
const MindScene = lazy(() => import("@/scenes/Mind/MindScene"));
const LabScene = lazy(() => import("@/scenes/Lab/LabScene"));
const ProjectRoomScene = lazy(() => import("@/scenes/Lab/ProjectRoomScene"));
const JourneyScene = lazy(() => import("@/scenes/Journey/JourneyScene"));
const PlaygroundScene = lazy(() => import("@/scenes/Playground/PlaygroundScene"));
const AICoreScene = lazy(() => import("@/scenes/AICore/AICoreScene"));
const ContactHubScene = lazy(() => import("@/scenes/ContactHub/ContactHubScene"));
const AdminLoginScene = lazy(() => import("@/scenes/Admin/AdminLoginScene"));
const AdminDashboardScene = lazy(() => import("@/scenes/Admin/AdminDashboardScene"));
const NotFoundScene = lazy(() => import("@/scenes/NotFound/NotFoundScene"));

export default function App() {
  return (
    <ErrorBoundary>
      <SoundProvider>
        <BrowserRouter>
          <IntroOverlay />
          <CustomCursor />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <AccessibleNav />
          <SoundToggle />
          <SiteFooter />
          <PageTransition>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<MapScene />} />
                <Route path="/origin" element={<OriginScene />} />
                <Route path="/mind" element={<MindScene />} />
                <Route path="/lab" element={<LabScene />} />
                <Route path="/lab/:id" element={<ProjectRoomScene />} />
                <Route path="/journey" element={<JourneyScene />} />
                <Route path="/playground" element={<PlaygroundScene />} />
                <Route path="/ai-core" element={<AICoreScene />} />
                <Route path="/contact" element={<ContactHubScene />} />
                <Route path="/admin/login" element={<AdminLoginScene />} />
                <Route path="/admin" element={<AdminDashboardScene />} />
                <Route path="*" element={<NotFoundScene />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </BrowserRouter>
      </SoundProvider>
    </ErrorBoundary>
  );
}