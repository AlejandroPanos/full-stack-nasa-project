import { useState } from "react";
import { Routes, Route } from "react-router";
import { useBleeps, FrameCorners } from "@arwes/react";

import usePlanets from "../hooks/usePlanets";
import useLaunches from "../hooks/useLaunches";

import Centered from "../components/Centered";
import Header from "../components/Header";
import Footer from "../components/Footer";

import Launch from "./Launch";
import History from "./History";
import Upcoming from "./Upcoming";
import type { BleepsNames } from "../settings";

const AppLayout = () => {
  const bleeps = useBleeps<BleepsNames>();

  const [frameVisible, setFrameVisible] = useState(true);
  const animateFrame = () => {
    setFrameVisible(false);
    setTimeout(() => setFrameVisible(true), 600);
  };

  const onSuccessSound = () => bleeps.success?.play();
  const onAbortSound = () => bleeps.abort?.play();
  const onFailureSound = () => bleeps.warning?.play();

  const { launches, isPendingLaunch, submitLaunch, abortLaunch } = useLaunches(
    onSuccessSound,
    onAbortSound,
    onFailureSound,
  );

  const planets = usePlanets();

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", margin: "auto" }}>
      <Header onNav={animateFrame} />
      <Centered style={{ flex: 1, paddingTop: 20, paddingBottom: 10 }}>
        <div
          style={{
            position: "relative",
            padding: "20px",
            opacity: frameVisible ? 1 : 0,
            transition: "opacity 300ms ease",
          }}
        >
          <FrameCorners
            style={
              {
                position: "absolute",
                inset: 0,
                "--arwes-frames-bg-color": "rgba(6, 20, 30, 0.4)",
                "--arwes-frames-line-color": "#4fd1e8",
              } as React.CSSProperties
            }
          />
          <div style={{ position: "relative" }}>
            <Routes>
              <Route
                path="/"
                element={
                  <Launch
                    entered={frameVisible}
                    planets={planets}
                    submitLaunch={submitLaunch}
                    isPendingLaunch={isPendingLaunch}
                  />
                }
              />
              <Route
                path="/launch"
                element={
                  <Launch
                    entered={frameVisible}
                    planets={planets}
                    submitLaunch={submitLaunch}
                    isPendingLaunch={isPendingLaunch}
                  />
                }
              />
              <Route
                path="/upcoming"
                element={
                  <Upcoming entered={frameVisible} launches={launches} abortLaunch={abortLaunch} />
                }
              />
              <Route
                path="/history"
                element={<History entered={frameVisible} launches={launches} />}
              />
            </Routes>
          </div>
        </div>
      </Centered>
      <Footer />
    </div>
  );
};

export default AppLayout;
