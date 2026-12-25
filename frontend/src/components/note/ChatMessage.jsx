import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import MessageBubble from "./MessageBubble";
import MessageString from "./MessageString";
import Loading from "../common/Loading";

function ChatMessages() {
  const { chat, messages, loading, sending } = useSelector(
    (state) => state.chat,
  );

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, sending]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center py-12">
        <Loading />
      </div>
    );
  }

  const subtitle = String(chat?.title || "")
    .split(" - ")
    .at(1);

  return (
    <div className="flex flex-col px-4 py-4 sm:px-6 sm:py-5 gap-4">
      {subtitle && (
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-base-content">
          {subtitle}
        </h2>
      )}

      <div className="flex flex-col gap-4">
        {messages.map((msg, index) => {
          const isString = typeof msg.content === "string";

          return isString ? (
            <MessageString key={msg._id || index} msg={msg} index={index} />
          ) : (
            <MessageBubble key={msg._id || index} message={msg} />
          );
        })}

        {sending && (
          <div className="flex justify-start">
            <div className="bg-primary/10 text-primary border border-primary/20 rounded-2xl rounded-tl-md px-4 py-2.5 text-sm font-semibold flex items-center gap-2">
              <span className="loading loading-dots loading-xs"></span>
              <span>Thinking...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export default ChatMessages;
