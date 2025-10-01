import { createSprinkles } from "@vanilla-extract/sprinkles";
import { colorProperties } from "../private/sprinkles.css";
import * as style from "./Button.css";
import clsx from "clsx";

const sprinkles = createSprinkles(colorProperties);
type Sprinkles = Parameters<typeof sprinkles>[0];

type ButtonProps = React.PropsWithChildren<{
  label: string;
  onClick?: () => void;
}> &
  Sprinkles;

function Button({ label, onClick, ...rest }: ButtonProps) {
  const className = clsx(style.button, sprinkles(rest));

  return (
    <div className={className} onClick={onClick}>
      <p unselectable="on">{label}</p>
    </div>
  );
}

export default Button;
