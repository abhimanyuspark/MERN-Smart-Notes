import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "../../redux/features/chat";
import toast from "react-hot-toast";

function MessageInput() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { chat, sending } = useSelector((state) => state.chat);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim() || sending) return;

    await toast.promise(
      dispatch(
        sendMessage({
          chatId: chat.chatId,
          message,
        }),
      ).unwrap(),
      {
        loading: "Sending...",
        success: "Sent!",
        error: (err) => err,
      },
    );

    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-base-200/70 border border-base-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 rounded-2xl px-3.5 py-1.5 transition-all"
    >
      <span className="text-primary shrink-0 flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4.5 h-4.5"
        >
          <path d="M12 2l2.09 6.26L20 10.35l-5.91 2.09L12 18.7l-2.09-6.26L4 10.35l5.91-2.09L12 2z" />
        </svg>
      </span>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask anything about this note..."
        className="flex-1 min-w-0 h-9 bg-transparent outline-none text-sm text-base-content placeholder:text-base-content/45"
      />

      <button
        type="submit"
        disabled={!message.trim() || sending}
        aria-label="Send message"
        className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center shrink-0 hover:brightness-110 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shadow-xs shadow-primary/25"
      >
        {sending ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        )}
      </button>
    </form>
  );
}

export default MessageInput;
