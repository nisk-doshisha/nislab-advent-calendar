import { Header } from "./components/Header";
import { CalendarGrid } from "./components/CalendarGrid";
import { AnimatedBackground } from "./components/AnimatedBackground";
import SnowflakeCursor from "./components/SnowflakeCursor";
import { getCalendar, resolveYear } from "./data";
import "./styles/animations.css";

const calendar = getCalendar(resolveYear(window.location.pathname));
document.title = calendar.title;

function App() {
  return (
    <div className="min-h-screen bg-gray-900/95 text-white relative">
      <AnimatedBackground />
      <Header calendar={calendar} />
      <main className="pb-16 relative z-10">
        <CalendarGrid calendar={calendar} />
        <p className="mt-8 text-center text-xs text-gray-500">※記事は各日の0時に公開されます</p>
      </main>
      <SnowflakeCursor />
    </div>
  );
}

export default App;
