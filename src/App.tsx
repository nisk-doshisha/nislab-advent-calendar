import { Header } from "./components/Header";
import { CalendarGrid } from "./components/CalendarGrid";
import { AnimatedBackground } from "./components/AnimatedBackground";
import SnowflakeCursor from "./components/SnowflakeCursor";
import "./styles/animations.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-900/95 text-white relative">
      <AnimatedBackground />
      <Header />
      <main className="pb-16 relative z-10">
        <CalendarGrid />
        <p className="mt-8 text-center text-xs text-gray-500">※記事は各日の0時に公開されます</p>
      </main>
      <SnowflakeCursor />
    </div>
  );
}

export default App;
