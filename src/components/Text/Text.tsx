import React from "react";
import { textProperties } from "../private/sprinkles.css";
import { createSprinkles } from "@vanilla-extract/sprinkles";
import clsx from "clsx";

const sprinkles = createSprinkles(textProperties);
type Sprinkles = Parameters<typeof sprinkles>[0];

type TextProps = React.PropsWithChildren<{}> & Sprinkles;

function Text({ children, ...rest }: TextProps) {
  return <p className={clsx(sprinkles(rest))}>{children}</p>;
}

export default Text;
