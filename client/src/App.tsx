import { BrowserRouter as Router } from "react-router";
import { AnimatorGeneralProvider, BleepsProvider } from "@arwes/react";

import AppLayout from "./pages/AppLayout";
import { bleepsSettings } from "./settings";

const App = () => {
  return (
    <AnimatorGeneralProvider
      duration={{ enter: 200, exit: 200, delay: 0, offset: 0, stagger: 0, limit: 0 }}
    >
      <BleepsProvider
        master={bleepsSettings.master}
        common={bleepsSettings.common}
        bleeps={bleepsSettings.bleeps}
      >
        <Router>
          <AppLayout />
        </Router>
      </BleepsProvider>
    </AnimatorGeneralProvider>
  );
};

export default App;
