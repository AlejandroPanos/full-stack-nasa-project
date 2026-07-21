import { css } from "@emotion/css";
import { Animator, Text } from "@arwes/react";
import { Link } from "react-router";
import { CircleCheck, RefreshCw, History as HistoryIcon } from "lucide-react";
import Clickable from "./Clickable";
import Centered from "./Centered";
import { theme } from "../settings";

const rootStyles = css`
  display: flex;
  flex-direction: row;
  line-height: 80px;
`;

const navButtonStyles = css`
  padding: 0 ${theme.padding / 2}px;
  font-size: 21px;
  display: flex;
  align-items: center;
  gap: 6px;

  a {
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${theme.color.content};
    text-decoration: none;
  }

  @media (max-width: ${theme.responsive.medium}px) {
    font-size: 16px;
    padding: 0 8px;
  }
`;

interface HeaderProps {
  onNav?: () => void;
}

const Header = ({ onNav }: HeaderProps) => (
  <Animator>
    <header>
      <Centered className={rootStyles}>
        <img
          src="/favicon.png"
          alt=""
          style={{ margin: "15px 10px 15px 0", height: "50px", width: "auto" }}
        />
        <Text
          as="span"
          style={{ fontWeight: "bold", marginLeft: 10, marginRight: 15, fontSize: 28 }}
        >
          NASA Mission Control
        </Text>
        <nav style={{ display: "flex" }}>
          <Clickable className={navButtonStyles} onClick={onNav}>
            <Link to="/launch">
              <CircleCheck size={20} /> Launch
            </Link>
          </Clickable>
          <Clickable className={navButtonStyles} onClick={onNav}>
            <Link to="/upcoming">
              <RefreshCw size={20} /> Upcoming
            </Link>
          </Clickable>
          <Clickable className={navButtonStyles} onClick={onNav}>
            <Link to="/history">
              <HistoryIcon size={20} /> History
            </Link>
          </Clickable>
        </nav>
      </Centered>
    </header>
  </Animator>
);

export default Header;
