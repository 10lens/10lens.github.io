import { MotionConfig } from "framer-motion";
import { Experience } from "./components/experience/Experience";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Experience />
    </MotionConfig>
  );
}
