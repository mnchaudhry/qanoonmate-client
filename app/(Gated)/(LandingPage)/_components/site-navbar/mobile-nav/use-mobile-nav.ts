import { useCallback, useState } from "react";

export const useMobileNav = () => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const toggleMenu = useCallback((id: string) => setOpenMenuId((current) => (current === id ? null : id)), []);
  return { openMenuId, toggleMenu };
};
