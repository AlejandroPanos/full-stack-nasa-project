import { css } from "@emotion/css";
import type { ReactNode } from "react";
import { theme } from "../settings";

const styles = css`
  margin: 0 auto;
  max-width: 800px;

  @media (max-width: ${theme.responsive.medium}px) {
    margin: 0 12px;
  }
`;

interface CenteredProps {
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}

const Centered = ({ className = "", children, ...rest }: CenteredProps) => (
  <div className={`${styles} ${className}`} {...rest}>
    {children}
  </div>
);

export default Centered;
