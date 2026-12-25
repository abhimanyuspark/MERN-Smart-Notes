import React from "react";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";

const ShowMedia = ({ onClose, media, type }) => {
  const theme = useSelector((state) => state.theme.theme);

  return createPortal(
    <div
      data-theme={theme}
      className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[90vh] bg-base-100 rounded-3xl border border-base-300 shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="h-14 px-5 border-b border-base-200 flex items-center justify-between">
          <span className="text-sm font-bold text-base-content">
            {type === "image" ? "Image Preview" : "Document Preview"}
          </span>
          <button
            type="button"
            className="btn btn-sm rounded-xl bg-base-200 hover:bg-base-300 border-0 font-semibold"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        {/* Content */}
        <div className="h-[calc(90vh-56px)] p-4 bg-base-200/50 overflow-auto flex items-center justify-center">
          {type === "image" ? (
            <img
              src={media}
              alt="Preview"
              className="max-w-full max-h-full object-contain rounded-xl shadow-md"
            />
          ) : (
            <object
              data={media}
              type="application/pdf"
              className="w-full h-full rounded-xl"
            >
              <iframe
                src={media}
                title="PDF Preview"
                className="w-full h-full border-0 rounded-xl"
              />

              <div className="flex flex-col items-center justify-center h-full gap-4">
                <p className="text-center text-sm text-base-content/70">
                  Unable to display PDF in your browser.
                </p>

                <a
                  href={media}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-xl"
                >
                  Open PDF
                </a>
              </div>
            </object>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ShowMedia;
