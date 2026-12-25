import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearChat, getChatMessages } from "../../redux/features/chat";
import ChatMessages from "./ChatMessage";
import MessageInput from "./MessageInput";

function ChatPage() {
  const dispatch = useDispatch();
  const { note } = useSelector((state) => state.notes);
  const id = note?.chatId?._id;

  useEffect(() => {
    if (id) {
      dispatch(getChatMessages(id));
    }

    return () => dispatch(clearChat());
  }, [id, dispatch]);

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="overflow-y-auto flex-1 min-h-0">
        <ChatMessages />
      </div>
      <div className="p-3 pt-2 border-t border-base-200/70 bg-base-100 shrink-0">
        <MessageInput />
      </div>
    </div>
  );
}

export default ChatPage;
