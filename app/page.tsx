import LandingPage from "@/src/app/components/LandingPage";
import { BrowserRouter } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    </div>
  );
}
