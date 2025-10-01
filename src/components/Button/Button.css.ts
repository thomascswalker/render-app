import { style } from "@vanilla-extract/css";
import { semanticColors } from "../private/colors";
import { defaultHeight } from "../private/constants";

export const button = style({
  alignContent: "center",
  alignItems: "center",
  background: semanticColors.primary,
  borderRadius: "12px",
  color: "white",
  justifyContent: "center",
  minWidth: "40px",
  padding: "8px",
  textAlign: "center",
  width: "fit-content",
  display: 'flex',
  height: defaultHeight,

  ":hover": {
    cursor: "pointer",
    backgroundColor: semanticColors.primaryHover,
  },
  ":active": {
    backgroundColor: semanticColors.primaryActive,
  },
});
