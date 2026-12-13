import type { OutputData } from "@editorjs/editorjs";

export type EditorHandle = { getData: () => Promise<OutputData>; clear: () => void };
