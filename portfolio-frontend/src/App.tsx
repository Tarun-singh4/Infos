import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AccessibleNav } from "@/components/navigation/AccessibleNav";
import MapScene from "@/scenes/Map/MapScene";
import OriginScene from "@/scenes/Origin/OriginScene";
import MindScene from "@/scenes/Mind/MindScene";
import LabScene from "@/scenes/Lab/LabScene";
import JourneyScene from "@/scenes/Journey/JourneyScene";
import PlaygroundScene from "@/scenes/Playground/PlaygroundScene";
import AICoreScene from "@/scenes/AICore/AICoreScene";
import ContactHubScene from "@/scenes/ContactHub/ContactHubScene";
import NotFoundScene from "@/scenes/NotFound/NotFoundScene";
import ProjectRoomScene from "@/scenes/Lab/ProjectRoomScene";


export default function App() {
  return (
    <BrowserRouter>
      <AccessibleNav />
      <Routes>
        <Route path="/" element={<MapScene />} />
        <Route path="/origin" element={<OriginScene />} />
        <Route path="/mind" element={<MindScene />} />
        <Route path="/lab" element={<LabScene />} />
        <Route path="/journey" element={<JourneyScene />} />
        <Route path="/playground" element={<PlaygroundScene />} />
        <Route path="/ai-core" element={<AICoreScene />} />
        <Route path="/contact" element={<ContactHubScene />} />
        <Route path="*" element={<NotFoundScene />} />
        <Route path="/lab" element={<LabScene />} />
        <Route path="/lab/:id" element={<ProjectRoomScene />} />
      </Routes>
    </BrowserRouter>
  );
}