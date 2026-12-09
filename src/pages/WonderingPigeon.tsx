import { useEffect, useRef, useState } from "react";
import defaultPigeon from "../assets/pigeons/default.png";
import { Message } from "./message";

type BirdPosition = {
  left: number;
  top: number;
};

type BirdPhase = "wandering" | "to-corner" | "fading" | "gone";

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
  onPigeonTap: (message: Message) => void;
  message: Message;
};

export function WonderingPigeon({
    onPigeonTap,
    message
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
    }, 2300);

    return () => window.clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    return () => {
      timeouts.current.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, []);

  function flyAway() {
    if (phase !== "wandering") return;

    // send to db shown

    setPhase("to-corner");
    const cornerPosition = {
      left: 16,
      top: Math.max(16, window.innerHeight - PIGEON_SIZE - 16),
    };
    currentPosition.current = cornerPosition;
    setDirection(1);
    setPosition(cornerPosition);    

    timeouts.current.push(
      window.setTimeout(() => {
        setPhase("fading");
        timeouts.current.push(
          window.setTimeout(() => setPhase("gone"), 250),
        );
        onPigeonTap(message)
        // prop back to home to show message
      }, 1500),
    );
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