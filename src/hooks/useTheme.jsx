import { useContext } from "react";
import { ThemeContext } from "../contexs/ThemeContex";

export default function useTheme() {
  let contexts = useContext(ThemeContext);
  if (contexts == undefined) {
    new Error("theme context should be only used in ThemeContexProvider");
  }
  return contexts;
}
