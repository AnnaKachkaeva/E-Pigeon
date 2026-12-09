import "./App.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./features/auth";
import { store } from "./store/store";
import Home from "./pages/home";
import History from "./pages/inbox";
import Send from "./pages/send";
import FullMessage, { Message } from "./pages/message";

type Screen = "home" | "inbox" | "send" | "message";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [unseenPigeons, setUnseenPigeons] = useState<Array<Message>>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  function openMessage(message: Message) {
    setSelectedMessage(message);
    setScreen("message");
  }
  
  useEffect(() => {
    authenticate();
  }, []);

  useEffect(() => {
    console.log("selectedMessage:", selectedMessage);
    setScreen("message")
  }, [selectedMessage]);

  const authenticate = async () => {
    try {
      const initData = window.Telegram?.WebApp.initData;
      if (!initData) {
        console.log("No Telegram initData APP SHOULD BE OPENED FROM TELEGRAM ONLY");
        return;
      }
      const res = await fetch(import.meta.env.VITE_AUTH_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            init_data: initData,
            t_user_name: window.Telegram?.WebApp.initDataUnsafe.user?.username,
            t_id: window.Telegram?.WebApp.initDataUnsafe.user?.id,
          }),
      });
      // console.log("username", window.Telegram?.WebApp.initDataUnsafe.user?.username)
      // console.log("id", window.Telegram?.WebApp.initDataUnsafe.user?.id)

      if (!res.ok) { return; }
      const data = await res.json();

      if (data?.authenticated) {
        console.log(data)
        dispatch(login({
          id: window.Telegram?.WebApp.initDataUnsafe.user?.id,
          name: window.Telegram?.WebApp.initDataUnsafe.user?.username || 'default_name'
        } as any))
      }
      if (data?.new_pigeons) {
        setUnseenPigeons(data?.new_pigeons)
      }
    } catch (err) {
      console.error("Auth error:", err);
    }
  };

  switch (screen) {
    case "inbox":
      return <History onBack={() => setScreen("home")} />;
    case "send":
      return <Send onBack={() => setScreen("home")} />;
    case "message":
      console.log("!!!! switch (screen) message")
      if (selectedMessage) {
        return (
          <FullMessage
            onBack={() => {
              setSelectedMessage(null);
              setScreen("home");
            }}
            message={selectedMessage}
          />
        );
      }
    default:
      return (
        <Home
          isAuthenticated={isAuthenticated}
          user={user}
          unseenPigeons={unseenPigeons}
          onHistory={() => setScreen("inbox")}
          onSend={() => setScreen("send")}
          onPigeonTap={setSelectedMessage}
        />
      );
  }
}

export default App;
