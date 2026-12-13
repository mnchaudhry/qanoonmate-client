import type React from "react";

export type Category = { key: string; title: string; description: string; href: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; image?: string };
