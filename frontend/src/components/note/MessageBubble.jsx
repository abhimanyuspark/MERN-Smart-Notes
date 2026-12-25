import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}
    >
      <div
        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed overflow-x-auto ${
          isUser
            ? "max-w-[85%] sm:max-w-[78%] bg-primary text-primary-content rounded-tr-md shadow-xs shadow-primary/20"
            : "max-w-full bg-base-200/75 text-base-content border border-base-300 rounded-tl-md"
        }`}
      >
        <div className="prose prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_code]:text-xs [&_pre]:overflow-x-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content?.text || ""}
          </ReactMarkdown>
        </div>

        <div
          className={`text-[10px] mt-1.5 font-medium ${
            isUser ? "text-primary-content/75 text-right" : "text-base-content/45"
          }`}
        >
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;
