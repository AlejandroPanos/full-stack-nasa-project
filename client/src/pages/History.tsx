import { useMemo } from "react";
import { Text } from "@arwes/react";

interface Launch {
  flightNumber: number;
  success: boolean;
  launchDate: string;
  mission: string;
  rocket: string;
  customers?: string[];
  upcoming: boolean;
}

interface HistoryProps {
  entered?: boolean;
  launches?: Launch[];
}

const History = ({ entered, launches }: HistoryProps) => {
  const tableBody = useMemo(() => {
    return launches
      ?.filter((launch) => !launch.upcoming)
      .map((launch) => (
        <tr key={String(launch.flightNumber)}>
          <td>
            <span style={{ color: launch.success ? "greenyellow" : "red" }}>█</span>
          </td>
          <td>{launch.flightNumber}</td>
          <td>{new Date(launch.launchDate).toDateString()}</td>
          <td>{launch.mission}</td>
          <td>{launch.rocket}</td>
          <td>{launch.customers?.join(", ")}</td>
        </tr>
      ));
  }, [launches]);

  return (
    <article id="history" style={{ opacity: entered ? 1 : 0, transition: "opacity 300ms" }}>
      <Text>
        History of mission launches including SpaceX launches starting from the year 2006.
      </Text>
      <table style={{ tableLayout: "fixed", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ width: "2rem" }}></th>
            <th style={{ width: "3rem" }}>No.</th>
            <th style={{ width: "9rem" }}>Date</th>
            <th>Mission</th>
            <th style={{ width: "7rem" }}>Rocket</th>
            <th>Customers</th>
          </tr>
        </thead>
        <tbody>{tableBody}</tbody>
      </table>
    </article>
  );
};

export default History;
