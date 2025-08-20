import { useState } from "react";
import { registerUser } from "../api/users";

export default function RegisterPage() {
  const [form, setForm] = useState({ email:"", password:"", first_name:"", last_name:"" });
  const [msg, setMsg] = useState<string | null>(null);
  const onChange = (e:any)=> setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e:any) => {
    e.preventDefault();
    setMsg(null);
    try { await registerUser(form); setMsg("Registered! Log in now."); }
    catch (err:any) { setMsg(`${err.message || "Registration failed"}`); }
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Register</h2>
      <input name="first_name" placeholder="First name" onChange={onChange} />
      <input name="last_name" placeholder="Last name" onChange={onChange} />
      <input name="email" type="email" placeholder="Email" onChange={onChange} />
      <input name="password" type="password" placeholder="Password" onChange={onChange} />
      <button>Sign up</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}