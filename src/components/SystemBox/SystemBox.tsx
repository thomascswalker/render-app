import type React from "react";
import { sprinkles, type Sprinkles } from "../private/sprinkles.css";
import * as style from "./SystemBox.css";
import clsx from "clsx";

export type SystemBoxProps = React.PropsWithChildren<{}> & Sprinkles;

function SystemBox({ children, ...rest }: SystemBoxProps) {
  const className = clsx(style.box, sprinkles(rest));
  return <div className={className}>{children}</div>;
}

export default SystemBox;
