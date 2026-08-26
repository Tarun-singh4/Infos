import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AccessibleNav } from "@/components/navigation/AccessibleNav";
//import { useSound } from "@/hooks/useSound";
import { SoundProvider } from "@/context/SoundContext";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import MapScene from "@/scenes/Map/MapScene";
import OriginScene from "@/scenes/Origin/OriginScene";
import MindScene from "@/scenes/Mind/MindScene";
import LabScene from "@/scenes/Lab/LabScene";
import ProjectRoomScene from "@/scenes/Lab/ProjectRoomScene";
import JourneyScene from "@/scenes/Journey/JourneyScene";
import PlaygroundScene from "@/scenes/Playground/PlaygroundScene";
import AICoreScene from "@/scenes/AICore/AICoreScene";
import ContactHubScene from "@/scenes/ContactHub/ContactHubScene";
import NotFoundScene from "@/scenes/NotFound/NotFoundScene";
import AdminLoginScene from "@/scenes/Admin/AdminLoginScene";
import AdminDashboardScene from "@/scenes/Admin/AdminDashboardScene";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/layout/PageTransition";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { IntroOverlay } from "@/components/intro/IntroOverlay";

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
          <Route path="*" element={<NotFoundScene />} />
          <Route path="/admin/login" element={<AdminLoginScene />} />
          <Route path="/admin" element={<AdminDashboardScene />} />
        </Routes>
        </PageTransition>
      </BrowserRouter>
    </SoundProvider>
    </ErrorBoundary>
  );
}