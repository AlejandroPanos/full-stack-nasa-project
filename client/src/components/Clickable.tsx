import type { MouseEvent, ReactNode } from "react";
import { useBleeps } from "@arwes/react";
import type { BleepsNames } from "../settings";

interface ClickableProps {
  className?: string;
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLSpanElement>) => void;
  [key: string]: unknown;
}

const Clickable = ({ children, onClick, ...rest }: ClickableProps) => {
  const bleeps = useBleeps<BleepsNames>();

  const clickWithSound = (e: MouseEvent<HTMLSpanElement>) => {
    bleeps.click?.play();
    onClick?.(e);
  };

  return (
    <span {...rest} onClick={clickWithSound}>
      {children}
    </span>
  );
};

export default Clickable;
