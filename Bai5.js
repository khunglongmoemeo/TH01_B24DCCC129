import React, { useState } from "react";
function Bai5() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password)
      setMsg("Vui lòng nhập đủ thông tin!");
    else setMsg(`Tên: ${form.name}, Email: ${form.email}, Mật khẩu: ${form.password}`);
  };
  return (
    <div><h1> Bai 5 </h1>
      <h2>Form Đăng ký</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Tên" onChange={handleChange} />
        <br />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <br />
        <input name="password" type="password" placeholder="Mật khẩu" onChange={handleChange} />
        <br />
        <button type="submit">Đăng ký</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}

export default Bai5;

