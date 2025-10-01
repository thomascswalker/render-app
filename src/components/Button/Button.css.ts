import { style } from "@vanilla-extract/css";
import { semanticColors } from "../private/colors";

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

  ":hover": {
    cursor: "pointer",
    backgroundColor: semanticColors.primaryHover,
  },
  ":active": {
    backgroundColor: semanticColors.primaryActive,
  },
});
