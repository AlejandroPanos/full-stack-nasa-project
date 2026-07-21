import { useMemo } from "react";
import type { FormEvent } from "react";
import { Text } from "@arwes/react";
import Clickable from "../components/Clickable";

import { css } from "@emotion/css";

const launchButtonStyles = css`
  background: transparent;
  border: 1px solid #7cff6b;
  color: #7cff6b;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: bold;

  &:hover {
    background: rgba(124, 255, 107, 0.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

interface Planet {
  kepler_name: string;
}

interface LaunchProps {
  entered?: boolean;
  planets?: Planet[];
  submitLaunch: (e: FormEvent<HTMLFormElement>) => void;
  isPendingLaunch: boolean;
}

const Launch = ({ entered, planets, submitLaunch, isPendingLaunch }: LaunchProps) => {
  const selectorBody = useMemo(() => {
    return planets?.map((planet) => (
      <option value={planet.kepler_name} key={planet.kepler_name}>
        {planet.kepler_name}
      </option>
    ));
  }, [planets]);

  const today = new Date().toISOString().split("T")[0];

  return (
    <div id="launch" style={{ opacity: entered ? 1 : 0, transition: "opacity 300ms" }}>
      <Text>
        Schedule a mission launch for interstellar travel to one of the Kepler Exoplanets.
      </Text>
      <Text>
        Only confirmed planets matching the following criteria are available for the earliest
        scheduled missions:
      </Text>
      <ul>
        <li>Planetary radius &lt; 1.6 times Earth's radius</li>
        <li>
          Effective stellar flux &gt; 0.36 times Earth's value and &lt; 1.11 times Earth's value
        </li>
      </ul>

      <form
        onSubmit={submitLaunch}
        style={{ display: "inline-grid", gridTemplateColumns: "auto auto", gridGap: "10px 20px" }}
      >
        <label htmlFor="launch-day">Launch Date</label>
        <input
          type="date"
          id="launch-day"
          name="launch-day"
          min={today}
          max="2040-12-31"
          defaultValue={today}
        />
        <label htmlFor="mission-name">Mission Name</label>
        <input type="text" id="mission-name" name="mission-name" />
        <label htmlFor="rocket-name">Rocket Type</label>
        <input type="text" id="rocket-name" name="rocket-name" defaultValue="Explorer IS1" />
        <label htmlFor="planets-selector">Destination Exoplanet</label>
        <select id="planets-selector" name="planets-selector">
          {selectorBody}
        </select>
        <Clickable>
          <button type="submit" className={launchButtonStyles} disabled={isPendingLaunch}>
            Launch Mission ✔
          </button>
        </Clickable>
        {isPendingLaunch && <span>Launching…</span>}
      </form>
    </div>
  );
};

export default Launch;
