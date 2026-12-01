import { useContext } from "react";
import { GlobalsContext } from "../context/ContextProvider";

export function useGlobals() {
  const globals = useContext(GlobalsContext);
  if (!globals) throw new Error("useGlobals requires ContextProvider.");
  return globals;
}
