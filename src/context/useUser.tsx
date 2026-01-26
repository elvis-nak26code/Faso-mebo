import { useContext } from "react";
import { UserContext } from "./userProvider";
import type { UserContextType } from "./UserTypes";

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser doit être utilisé dans un UserProvider");
  return context;
};
