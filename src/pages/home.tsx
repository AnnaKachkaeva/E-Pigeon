import { WonderingPigeon } from "./WonderingPigeon";

type HomeProps = {
  isAuthenticated: boolean;
  user: { name: string } | null;
  unseenPigeons: BigInteger[];
  onHistory: () => void;
  onSend: () => void;
};

function Home({
  isAuthenticated,
  user,
  unseenPigeons,
  onHistory,
  onSend,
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
        {unseenPigeons.map((pigeonId) => (
          <WonderingPigeon messageId={pigeonId} key={pigeonId.toString()} />
        ))}
      </div>
    </div>
  );
}

export default Home;
