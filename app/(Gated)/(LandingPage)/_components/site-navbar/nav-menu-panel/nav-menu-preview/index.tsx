"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { NavMenuPreviewItem } from "../nav-menu-panel.types";

const NavMenuPreview = ({ item, onNavigate }: { item: NavMenuPreviewItem; onNavigate: (label: string, href: string) => void }) => (
  <Link href={item.href} onClick={() => onNavigate(item.title, item.href)} className="relative block h-full min-h-64 w-60 shrink-0 overflow-hidden rounded-2xl bg-secondary">
    <AnimatePresence initial={false}>
      <motion.div
        key={item.key}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <Image src={item.image} alt="" fill sizes="240px" className="object-cover" />
      </motion.div>
    </AnimatePresence>
    <span className="absolute inset-x-2 bottom-2 rounded-xl bg-background px-3 py-2.5">
      <motion.span key={item.key} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-foreground">{item.title}</span>
        <span className="text-xs text-muted-foreground">{item.body}</span>
      </motion.span>
    </span>
  </Link>
);

export default NavMenuPreview;
