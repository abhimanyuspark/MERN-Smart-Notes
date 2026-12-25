import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "../../redux/features/chat";

const MessageString = ({ msg, index }) => {
  let content = {};
  try {
    content = typeof msg.content === "string" ? JSON.parse(msg.content) : msg.content || {};
  } catch {
    content = { summary: msg.content, suggestedQuestions: [] };
  }
  const dispatch = useDispatch();
  const { chat } = useSelector((state) => state.chat);

  const handleSubmit = (message) => {
    if (!message.trim()) return;

    dispatch(
      sendMessage({
        chatId: chat.chatId,
        message,
      }),
    );
  };

  return (
    <div
      key={index}
      className="rounded-2xl p-5 bg-base-200/60 border border-base-300 overflow-x-auto animate-fade-in"
    >
      <div className="flex items-center gap-2 mb-2.5">
        <span className="w-6 h-6 rounded-lg bg-primary/12 text-primary flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5"
          >
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          {content?.action === "updated" ? "Updated Summary" : "Summary"}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-base-content/85">
        {content?.summary}
      </p>

      {content?.suggestedQuestions?.length > 0 && (
        <div className="mt-5 pt-4 border-t border-base-300/70">
          <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/55 mb-2.5">
            Suggested Questions
          </h3>

          <div className="flex flex-col items-start gap-2">
            {content.suggestedQuestions.map((q, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSubmit(q)}
                className="text-left text-xs sm:text-sm font-medium px-3.5 py-2 rounded-xl bg-base-100 border border-base-300 text-base-content/85 hover:border-primary/50 hover:bg-primary/8 hover:text-primary transition-all cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageString;
