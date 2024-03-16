import { useState } from "react";

export function useLoader() {
  const [loader, setLoader] = useState(true);
  return {
    loader,
    setLoader,
  };
}
