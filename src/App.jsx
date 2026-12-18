import { BrowserRouter, Route, Routes } from "react-router";
import Home from "@/page/homepage/Home";
import About from "@/page/about/About";
import DetailSurah from "@/page/detailSurah/DetailSurah";
import Changelog from "@/page/staticPage/Changelog";
import NotFound from "@/page/staticPage/NotFound";
import { useState } from "react";
import TopBarProgress from "react-topbar-progress-indicator";
import ProgresContext from "@/lib/ProgresContext";
import ThemeContext from "@/lib/ThemeContext";
import { useThemeState } from "@/lib/useTheme";
import Matsurat from "@/page/matsurat/Matsurat";
import { Toaster } from "react-hot-toast";
import Quiz from "@/page/staticPage/Quiz";
import Screensaver from "@/page/screensaver/Screensaver";
import DailyPrayer from "@/page/daily-prayer/DailyPrayer";
import ScrollToTop from "./lib/ScrollToTop";

function App() {
   const progresBarState = useState(true);
   const theme = useThemeState();

   return (
      <BrowserRouter>
         <ScrollToTop />
         <ThemeContext.Provider value={theme}>
            <ProgresContext.Provider value={progresBarState}>
               <Toaster
                  position="top-right"
                  reverseOrder={false}
                  toastOptions={{
                     duration: 1000,
                  }}
               />
               {progresBarState[0] && <TopBarProgress />}
               <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/surah" element={<Home />} />
                  <Route path="/surah/:id" element={<DetailSurah />} />
                  <Route path="/tentang-kami" element={<About />} />
                  <Route path="/changelog" element={<Changelog />} />
                  <Route path="/matsurat" element={<Matsurat />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/quiz/:id" element={<Quiz />} />
                  <Route path="/quote" element={<Screensaver />} />
                  <Route path="/doa-harian" element={<DailyPrayer />} />
                  <Route path="/*" element={<NotFound />} />
               </Routes>
            </ProgresContext.Provider>
         </ThemeContext.Provider>
      </BrowserRouter>
   );
}

export default App;
