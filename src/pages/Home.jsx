import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useLocation } from "react-router-dom";

export default function Home() {
  const { user, setToken } = useContext(AppContext);
  const location = useLocation();

  useEffect(() => {
    // read token from query string
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get("token");

    if (token) {
      // save to session storage
      sessionStorage.setItem("token", token);

      // update context
      setToken(token);

      // optional: clean token from URL so it doesn’t stay visible
      window.history.replaceState({}, document.title, "/home");
    }
  }, [location, setToken]);

  return (
    <div>
      <div></div>
      <div>{user?.name}</div>
      <div>{user?.email}</div>
    </div>
  );
}
