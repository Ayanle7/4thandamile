import { handleLogin } from "@/lib/apiClient";
import { useState } from "react";

const TestLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const success = await handleLogin(email, password);
    if (success) alert("Logged in!");
  };

  return (
    <div className="p-4">
      <h1>Test Login</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        type="password"
      />
      <button onClick={login}>Login</button>
    </div>
  );
};

export default TestLogin;