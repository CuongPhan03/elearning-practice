import { useEffect, type PropsWithChildren } from "react";

export default function BeforeUnload({ children }: PropsWithChildren) {
  useEffect(() => {
    const handleBeforeunload = (event: any) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeunload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeunload);
    };
  }, []);

  return children;
}
