import { useMemo } from "react";
import { Text } from "@arwes/react";
import Clickable from "../components/Clickable";

interface Launch {
  flightNumber: number;
  launchDate: string;
  mission: string;
  rocket: string;
  target: string;
  upcoming: boolean;
}

interface UpcomingProps {
  entered?: boolean;
  launches?: Launch[];
  abortLaunch: (id: number) => void;
}

const Upcoming = ({ entered, launches, abortLaunch }: UpcomingProps) => {
  const tableBody = useMemo(() => {
    return launches
      ?.filter((launch) => launch.upcoming)
      .map((launch) => (
        <tr key={String(launch.flightNumber)}>
          <td>
            <Clickable
              style={{ color: "red", cursor: "pointer" }}
              onClick={() => abortLaunch(launch.flightNumber)}
            >
              ✖
            </Clickable>
          </td>
          <td>{launch.flightNumber}</td>
          <td>{new Date(launch.launchDate).toDateString()}</td>
          <td>{launch.mission}</td>
          <td>{launch.rocket}</td>
          <td>{launch.target}</td>
        </tr>
      ));
  }, [launches, abortLaunch]);

  return (
    <div id="upcoming" style={{ opacity: entered ? 1 : 0, transition: "opacity 300ms" }}>
      <Text>
        Upcoming missions including both SpaceX launches and newly scheduled Zero to Mastery
        rockets.
      </Text>
      <Text>Warning! Clicking on the ✖ aborts the mission.</Text>
      <table style={{ tableLayout: "fixed", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ width: "3rem" }}></th>
            <th style={{ width: "3rem" }}>No.</th>
            <th style={{ width: "10rem" }}>Date</th>
            <th style={{ width: "11rem" }}>Mission</th>
            <th style={{ width: "11rem" }}>Rocket</th>
            <th>Destination</th>
          </tr>
        </thead>
        <tbody>{tableBody}</tbody>
      </table>
    </div>
  );
};

export default Upcoming;
