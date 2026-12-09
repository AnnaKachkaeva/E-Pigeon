import { Message } from "./message";
import { WonderingPigeon } from "./WonderingPigeon";

type HomeProps = {
  isAuthenticated: boolean;
  user: { name: string } | null;
  unseenPigeons: Message[];
  onHistory: () => void;
  onSend: () => void;
  onPigeonTap: (message: Message) => void;
};

const mock_message: Message = {
  sender_name: "uuu_aaa",
  pigeon_id: 1,
  message_id: BigInt(123),
  delivered_at: "02.12.1999",
  message_text: "oooo lala"
};

function Home({
  isAuthenticated,
  user,
  unseenPigeons,
  onHistory,
  onSend,
  onPigeonTap
}: HomeProps) {
  var showHomeContent = isAuthenticated || import.meta.env.VITE_ENV === "test" 

  return (
    <div className="app-shell">
      <div className={isAuthenticated ? "home-panel" : "app"}>
        {showHomeContent ? (
          <>
            <h1>E-Pigeon 🕊️</h1> <p>Hello, {user?.name}</p>
            <div className="action-buttons">
              <button onClick={onHistory}>inbox</button>
              <button onClick={onSend}>send a pigeon</button>
            </div>
          </>
        ) : (
          <h1>Authenticating...</h1>
        )}
        {/* <WonderingPigeon message={mock_message} key={"123"} onPigeonTap={onPigeonTap}/> */}
        {unseenPigeons.map((pigeon) => (
          <WonderingPigeon message={pigeon} key={pigeon.pigeon_id.toString()} onPigeonTap={onPigeonTap} />
        ))}
      </div>
    </div>
  );
}

export default Home;
