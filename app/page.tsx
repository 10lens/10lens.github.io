import AboutScene from "@/components/scenes/AboutScene";
import CraftScene from "@/components/scenes/CraftScene";
import EndingScene from "@/components/scenes/EndingScene";
import IntroScene from "@/components/scenes/IntroScene";
import VisualsScene from "@/components/scenes/VisualsScene";

export default function HomePage() {
  return (
    <main id="main">
      <IntroScene />
      <AboutScene />
      <VisualsScene />
      <CraftScene />
      <EndingScene />
    </main>
  );
}
