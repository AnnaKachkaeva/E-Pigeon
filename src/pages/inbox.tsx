import { useState } from "react";

type HistoryProps = {
  onBack: () => void;
};

type PageStatus = "ready" | "loading" | "sent_ok";

const mock_messages = {
  "messages": [
    {
      "sender_name": "ulitka_lee",
      "pigeon_id": 1,
      "delivered_at": "27.11.2026 11:51",
      "message_text": "ulitka_lee"
    },
    {
      "sender_name": "ulitka_lee",
      "pigeon_id": 1,
      "delivered_at": "27.11.2026 11:51",
      "message_text": "ulitka_lee"
    },
    {
      "sender_name": "ulitka_lee",
      "pigeon_id": 1,
      "delivered_at": "27.11.2026 17:43",
      "message_text": "Dddhhhh"
    },
    {
      "sender_name": "ulitka_lee",
      "pigeon_id": 1,
      "delivered_at": "30.11.2026 08:00",
      "message_text": ";lkjh"
    }
  ]
}

function History({ onBack }: HistoryProps) {
  const [activeTab, setActiveTab] = useState<"sent" | "inbox">("inbox");
  const [pageStatus, setPageStatus] = useState<PageStatus>("ready");


  const retrieveMessages = async () => {
    setPageStatus("loading");
    console.log("start sending")

    const telegramUser = window.Telegram?.WebApp.initDataUnsafe.user;
    setPageStatus("loading");
    try {
      const response = await fetch(
        new URL("/check-mail-inbox", import.meta.env.VITE_AUTH_URL),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sender_id:  window.Telegram?.WebApp.initDataUnsafe.user?.id
          }),
        },
      );
      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(responseText || `Request failed (${response.status})`);
      }

      console.log("Pigeon sent:", responseText);
      setPageStatus("sent_ok");
      onBack();
    } catch (error) {
      setSendError(
        error instanceof Error ? error.message : "Could not send the pigeon.",
      );
      setPageStatus("ready");
    }
  };

  return (
    <div className="app-shell">
      <div className="content-panel history-panel">
        <header className="history-header">
          <button
            className="back-button"
            type="button"
            aria-label="Go back"
            onClick={onBack}
          >
            ←
          </button>
          <h1>history</h1>
          <button
            className="history-refresh-button"
            type="button"
            aria-label="Refresh history (not available yet)"
            title="Refresh history is not available yet"
            disabled
          >
            ↻
          </button>
        </header>

        <div className="history-tabs" role="group" aria-label="Message history">
          <button
            className={activeTab === "sent" ? "active" : ""}
            type="button"
            aria-pressed={activeTab === "sent"}
            onClick={() => setActiveTab("sent")}
          >
            sent
          </button>
          <button
            className={activeTab === "inbox" ? "active" : ""}
            type="button"
            aria-pressed={activeTab === "inbox"}
            onClick={() => setActiveTab("inbox")}
          >
            inbox
          </button>
        </div>

        <section className="history-content" aria-live="polite">
          { pageStatus === "loading" ?
            (
            <p>Loading...</p>
            ) :
            activeTab === "sent" ? (
              <>
                <p>Sent pigeons will appear here.</p>
                <MessageList messages={mock_messages.messages} />
              </>
            ) : (
              <p>Received pigeons will appear here.</p>
            )
          }
        </section>
      </div>
    </div>
  );
}

type Message = {
  sender_name: string
  pigeon_id: number
  delivered_at: string
  message_text: string
}

function MessageItem({ message }: { message: Message }) {
  return (
    <li className="message-item">
      <article className="message-card">
        <img
          src={"front/src/assets/pigeons/default.png"}
          alt={`${message.pigeon_id}'s profile picture`}
          className="pigeon-avatar"
          width={40}
          height={40}
        />

        <div className="message-content">
          <header className="message-meta">
            <span className="message-sender">
              {message.sender_name}
            </span>
            <time className="message-date">
              {message.delivered_at}
            </time>
          </header>

          {/* <p className="message-body">{message.text}</p> */}
        </div>
      </article>
    </li>
  );
}

export function MessageList({ messages }: { messages: Message[] }) {
  return (
    <section className="messages-feed" aria-label="Messages">
      <ul className="message-list">
        {messages.map((msg) => (
          <MessageItem key={msg.delivered_at} message={msg} />
        ))}
      </ul>
    </section>
  );
}

export default History;
