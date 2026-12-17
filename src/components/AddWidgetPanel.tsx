"use client";

import { useState } from "react";
import { CloseIcon } from "./icons";

export function AddWidgetPanel({
  categoryName,
  onClose,
  onAdd,
}: {
  categoryName: string;
  onClose: () => void;
  onAdd: (name: string, text: string) => void;
}) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const nameError = touched && name.trim().length === 0;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-widget-title"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setTouched(true);
          if (name.trim()) onAdd(name.trim(), text.trim());
        }}
        className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-[#0f1b4d] px-5 py-3 text-white">
          <h2 id="add-widget-title" className="text-base font-semibold">Add Widget</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-white/10"><CloseIcon /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p className="mb-5 text-base text-slate-700">
            Add a new widget to <span className="font-semibold">{categoryName}</span>
          </p>

          <label htmlFor="w-name" className="mb-1.5 block text-sm font-medium text-slate-800">
            Widget name <span className="text-red-600">*</span>
          </label>
          <input
            id="w-name"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={nameError}
            aria-describedby={nameError ? "w-name-err" : undefined}
            placeholder="e.g. Top Risky Clusters"
            className={`w-full rounded-lg border px-3 py-2.5 text-base outline-none focus:ring-2 ${
              nameError ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
            }`}
          />
          {nameError && <p id="w-name-err" className="mt-1 text-sm text-red-600">Widget name is required.</p>}

          <label htmlFor="w-text" className="mb-1.5 mt-5 block text-sm font-medium text-slate-800">Widget text</label>
          <textarea
            id="w-text"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Any random text"
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
          <button type="button" onClick={onClose} className="rounded-lg border border-[#0f1b4d] px-6 py-2.5 text-base font-medium text-[#0f1b4d] hover:bg-slate-50">Cancel</button>
          <button type="submit" className="rounded-lg bg-[#0f1b4d] px-6 py-2.5 text-base font-medium text-white hover:bg-[#1a2a6c]">Confirm</button>
        </div>
      </form>
    </div>
  );
}
