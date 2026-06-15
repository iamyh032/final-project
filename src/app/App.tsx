"use client";

import { useState } from "react";
import { HomePageView } from "./components/HomePageView";
import { RoutinePageView } from "./components/RoutinePageView";
import { GardenPageView } from "./components/GardenPageView";
import { ComfortPageView } from "./components/ComfortPageView";

export type Page = "home" | "routine" | "garden" | "comfort";

const navItems: { id: Page; icon: string; label: string }[] = [
  { id: "home", icon: "", label: "홈" },
  { id: "routine", icon: "", label: "루틴" },
  { id: "garden", icon: "", label: "정원" },
  { id: "comfort", icon: "", label: "메시지" },
];

export default function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="bg-[#fffdf9] flex flex-col" style={{ minHeight: "100dvh", maxWidth: "448px", margin: "0 auto", position: "relative" }}>
      {/* Scrollable page content */}
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: "64px" }}>
        {page === "home" && <HomePageView navigate={setPage} />}
        {page === "routine" && <RoutinePageView navigate={setPage} />}
        {page === "garden" && <GardenPageView navigate={setPage} />}
        {page === "comfort" && <ComfortPageView navigate={setPage} />}
      </div>

      {/* Fixed bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 backdrop-blur-[6px] bg-[rgba(255,253,249,0.85)] pt-[16px] px-[24px] z-[10]"
        style={{ maxWidth: "448px", margin: "0 auto", left: "50%", transform: "translateX(-50%)" }}
      >
        <div aria-hidden className="absolute border-[rgba(243,244,246,0.5)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-5px_20px_0px_rgba(0,0,0,0.03)]" />
        <div className="flex items-center justify-between max-w-[448px] w-full pb-[8px]">
          {navItems.map(({ id, icon, label }) => {
            const active = page === id;
            return (
              <button
                key={id}
                onClick={() => setPage(id)}
                className="flex flex-col gap-[6px] items-center w-[64px] cursor-pointer"
              >
                <span
                  className="text-[20px]"
                  style={{ color: active ? "#ff9e8e" : "#9ca3af" }}
                >
                  {icon}
                </span>
                <span
                  className="text-[11px]"
                  style={{
                    color: active ? "#ff9e8e" : "#9ca3af",
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontWeight: active ? "700" : "500",
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
