import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import { ScrollProgress } from "@/components/motion";
import { Main } from "@/sections/Main";
import { Sidebar } from "@/sections/Sidebar";

function App() {
  return (
    <div className="ambient min-h-screen">
      <ScrollProgress />
      <div className="mx-auto grid max-w-[1180px] items-start gap-8 px-4 pb-16 pt-6 md:px-8 lg:grid-cols-[340px_1fr]">
        <Sidebar />
        <Main />
      </div>
    </div>
  );
}

export default App;
