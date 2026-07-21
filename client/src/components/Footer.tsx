import { Animator, Text } from "@arwes/react";
import Centered from "./Centered";

const Footer = () => (
  <Animator>
    <footer>
      <Centered style={{ padding: "10px 0" }}>
        <Text style={{ fontSize: 14, margin: "10px 0" }}>
          This is not an official site and is not affiliated with NASA or SpaceX in any way. For
          educational purposes only.
        </Text>
      </Centered>
    </footer>
  </Animator>
);

export default Footer;
