import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/users";

export default function LoginPage() {
  const [form, setForm] = useState({ email:"", password:"" });
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();
  const onChange = (e:any)=> setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e:any) => {
    e.preventDefault();
    setErr(null);
    try { await loginUser(form); nav("/teams"); }
    catch (e:any) { setErr(e.message || "Login failed"); }
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Login</h2>
      <input name="email" type="email" placeholder="Email" onChange={onChange} />
      <input name="password" type="password" placeholder="Password" onChange={onChange} />
      <button>Log in</button>
      {err && <p> {err}</p>}
    </form>
  );
}