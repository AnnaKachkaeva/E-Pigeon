import { useEffect, useRef, useState } from "react";
import defaultPigeon from "../assets/pigeons/default.png";
import { Message } from "./message";

type BirdPosition = {
  left: number;
  top: number;
};

type BirdPhase = "wandering" | "fading" | "gone";

const PIGEON_SIZE = 72;

function getRandomPosition(): BirdPosition {
  const maxLeft = Math.max(20, window.innerWidth - PIGEON_SIZE - 20);
  const maxTop = Math.max(20, window.innerHeight - PIGEON_SIZE - 20);

  return {
    left: 20 + Math.random() * (maxLeft - 20),
    top: 20 + Math.random() * (maxTop - 20),
  };
}

type PigeonProps = {
  setUnseenPigeons: (messages: Message[]) => void;
  onPigeonTap: (message: Message) => void;
  message: Message;
};

export function WonderingPigeon({
    onPigeonTap,
    message,
    setUnseenPigeons
}: PigeonProps
) {
  const [position, setPosition] = useState(getRandomPosition);
  const [direction, setDirection] = useState(1);
  const [phase, setPhase] = useState<BirdPhase>("wandering");
  const currentPosition = useRef(position);
  const timeouts = useRef<number[]>([]);

  useEffect(() => {
    if (phase !== "wandering") return;

    const interval = window.setInterval(() => {
      const nextPosition = getRandomPosition();
      setDirection(nextPosition.left < currentPosition.current.left ? 1 : -1);
      currentPosition.current = nextPosition;
      setPosition(nextPosition);
    }, 1900);

    return () => window.clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    return () => {
      timeouts.current.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, []);

  async function setPigeonSeen() {
    try {
        const url = new URL("/free_pigeon", import.meta.env.VITE_AUTH_URL);
        url.searchParams.set("message_id", String(message.message_id));
        url.searchParams.set("recipient_t_id", String( window.Telegram?.WebApp.initDataUnsafe.user?.id));
        const respons = await fetch(url, { method: "GET" });

        const res = await respons.json();
        setUnseenPigeons(res.new_pigeons ?? [])
    } catch (error) {
      console.log(error)
    }
  }


  function flyAway() {
    if (phase !== "wandering") return;

    timeouts.current.push(
      window.setTimeout(() => {
        setPhase("fading");
        timeouts.current.push(
          window.setTimeout(() => setPhase("gone"), 250),
        );
        onPigeonTap(message)
      }, 200),
    );

    setPigeonSeen()
  }

  if (phase === "gone") return null;

  return (
    <button
      className={`flying-pigeon ${phase}`}
      type="button"
      aria-label="Tap the pigeon to send it flying away"
      disabled={phase !== "wandering"}
      onClick={flyAway}
      style={{
        left: position.left,
        top: position.top,
        transform: `scaleX(${direction})`,
      }}
    >
      <img src={defaultPigeon} alt="" draggable={false} />
    </button>
  );
}