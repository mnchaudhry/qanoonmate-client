import { useEffect, useRef } from "react";

export const useHtmlContent = (html: string) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = html;
  }, [html]);

  return ref;
};
