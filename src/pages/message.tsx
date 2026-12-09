import { useState } from "react";

type MessageProps = {
  onBack: () => void;
  message: Message
};

function FullMessage({
    onBack,
    message
}: MessageProps) {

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
          <h1>Message from {message.sender_name}</h1>
          <button
            className="back-button-cross"
            type="button"
            aria-label="Go back"
            onClick={onBack}
          >
            x
          </button>
        </header>
        <article className="full-message">
          <p className="full-message-text">{message.message_text}</p>
          <time className="full-message-date">{message.delivered_at}</time>
        </article>
      </div>
    </div>
  );
}

export type Message = {
  sender_name: string
  pigeon_id: number
  message_id: BigInt
  delivered_at: string
  message_text: string
}

export default FullMessage;
