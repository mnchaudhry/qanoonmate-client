"use client";
import EditorJS, { type OutputData } from "@editorjs/editorjs";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { EditorHandle } from "./editor.types";
export type { EditorHandle } from "./editor.types";


type Props = { data?: OutputData; onChange?: (data: OutputData) => void; onUploadFeatured?: (file: File) => Promise<void> | void };



const Editor = forwardRef<EditorHandle, Props>(
  (
    {
      data,
      // onChange, onUploadFeatured
    },
    ref,
  ) => {
    const holderId = useRef(`editorjs-${Math.random().toString(36).slice(2)}`).current;
    const instanceRef = useRef<EditorJS | null>(null);
    // const cleanupRef = useRef<(() => void) | null>(null)
    const isInitializedRef = useRef(false);

    useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          if (!instanceRef.current) return { time: Date.now(), blocks: [] };
          const d = await instanceRef.current.save();
          return d;
        },
        clear: () => {
          instanceRef.current?.clear();
        },
      }),
      [],
    );

    useEffect(() => {
      if (isInitializedRef.current) return;

      // let isMounted = true
      const init = async () => {
        // Ensure holder element exists and is clean
        const holderElement = document.getElementById(holderId);
        if (!holderElement) return;

        // Clear any existing content
        holderElement.innerHTML = "";

        const editor = new EditorJS({
          holder: holderId,
          data: data?.blocks?.length ? data : { time: Date.now(), blocks: [] },
          autofocus: true,
          placeholder: "Start writing...",
        });
        instanceRef.current = editor;
        isInitializedRef.current = true;

        // try { const mod = await import("editorjs-drag-drop") const DragDrop = (mod as any).default || (mod as any) new DragDrop(editor) } catch { } const dropZone = document.getElementById(holderId) if (dropZone) { const onDragOver = (e: DragEvent) => { e.preventDefault() } const onDrop = async (e: DragEvent) => { e.preventDefault() const files = Array.from(e.dataTransfer?.files || []) for (const f of files) { if (f.type.startsWith("image/")) { const fd = new FormData(); fd.append("image", f) const res = await fetch("/api/blogs/upload-featured-image", { method: "POST", body: fd }) const json = await res.json() const url = json?.data?.url || json?.url if (url) instanceRef.current?.blocks.insert("image", { file: { url } } as any) } } } dropZone.addEventListener("dragover", onDragOver as any) dropZone.addEventListener("drop", onDrop as any) cleanupRef.current = () => { dropZone.removeEventListener("dragover", onDragOver as any) dropZone.removeEventListener("drop", onDrop as any) } }
      };
      init();
      return () => {
        // isMounted = false try { cleanupRef.current?.() } catch { }
        try {
          const inst: any = instanceRef.current;
          if (inst && typeof inst.destroy === "function") {
            inst.destroy();
          } else if (inst && typeof inst.clear === "function") {
            inst.clear();
          }
        } catch {}
        instanceRef.current = null;
        isInitializedRef.current = false;
      };
    }, [data, holderId]);

    return (
      <div className="min-h-[50vh]">
        <div id={holderId} className="px-0 md:px-0 py-2" />
      </div>
    );
  },
);

Editor.displayName = "Editor";
export default Editor;
