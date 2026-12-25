import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";

export default function UploadModal({ isOpen, onClose, onUpload }) {
  const theme = useSelector((state) => state.theme.theme);
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState("idle"); // "idle" | "uploading" | "done"

  useEffect(() => {
    if (!isOpen) {
      setFiles([]);
      setStatus("idle");
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const addFiles = (incoming) => {
    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name + f.size));
      return [
        ...prev,
        ...[...incoming].filter((f) => !existing.has(f.name + f.size)),
      ];
    });
  };

  const removeFile = (i) =>
    setFiles((prev) => prev.filter((_, idx) => idx !== i));

  const handleUpload = () => {
    if (!files.length) return;
    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    setStatus("uploading");

    Promise.resolve(onUpload(formData))
      .then(() => setStatus("done"))
      .catch((err) => {
        console.error("Upload error:", err);
        setStatus("idle");
      });
  };

  const formatBytes = (b) => {
    if (b < 1024) return `${b} B`;
    if (b < 1048576) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / 1048576).toFixed(1)} MB`;
  };

  return createPortal(
    <div
      data-theme={theme}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-base-100 rounded-3xl border border-base-300 shadow-2xl overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="relative flex items-center justify-center px-6 pt-6 pb-3">
          <h2 className="text-xl font-extrabold tracking-tight text-base-content">
            Add Files
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 p-1.5 rounded-xl hover:bg-base-200 text-base-content/50 hover:text-base-content transition-colors cursor-pointer"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
          {/* Drop zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              addFiles(e.dataTransfer.files);
            }}
            onClick={() => inputRef.current?.click()}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 cursor-pointer transition-all ${
              isDragging
                ? "border-primary bg-primary/10"
                : "border-primary/35 bg-primary/4 hover:bg-primary/8 hover:border-primary/60"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-7 h-7"
              >
                <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                <path d="M12 12v9" />
                <path d="m16 16-4-4-4 4" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-base-content text-center">
              Drop PDF, JPG or PNG files here
            </p>
            <span className="btn btn-primary btn-sm h-9 px-5 rounded-xl font-semibold border-0 shadow-sm shadow-primary/25 pointer-events-none">
              Browse Files
            </span>
          </div>

          {/* File list */}
          {files.length > 0 && (
            <ul className="flex flex-col gap-2 max-h-40 overflow-y-auto">
              {files.map((f, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 bg-base-200 border border-base-300 rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-primary shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                    />
                  </svg>
                  <span className="flex-1 truncate font-medium">{f.name}</span>
                  <span className="text-xs text-base-content/50 shrink-0">
                    {formatBytes(f.size)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="p-1 rounded-lg hover:bg-base-300 text-base-content/45 hover:text-base-content cursor-pointer"
                    aria-label={`Remove ${f.name}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-base-content/45">
            <span className="flex-1 h-px bg-base-300" />
            <span>or</span>
            <span className="flex-1 h-px bg-base-300" />
          </div>

          {/* Upload button */}
          <button
            type="button"
            onClick={handleUpload}
            disabled={!files.length || status === "uploading"}
            className={`flex items-center justify-center gap-2 rounded-xl h-11 px-4 text-sm font-semibold border transition-all cursor-pointer active:scale-[.99]
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${
                status === "done"
                  ? "bg-success border-success text-success-content"
                  : files.length > 0
                    ? "bg-primary border-primary text-primary-content hover:brightness-105 shadow-sm shadow-primary/25"
                    : "bg-base-100 border-base-300 text-base-content"
              }`}
          >
            {status === "uploading" ? (
              <>
                <span className="loading loading-spinner loading-xs"></span>
                <span>Uploading...</span>
              </>
            ) : status === "done" ? (
              <span>✓ Uploaded!</span>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>
                  Upload{" "}
                  {files.length > 0
                    ? `${files.length} file${files.length > 1 ? "s" : ""}`
                    : "Files"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
