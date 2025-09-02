import { useEffect, useState } from "react";
import { useauth } from "../context/AuthContxt.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const { login, user, setUser } = useauth();  // make sure `setUser` is provided in your context
  const navigate = useNavigate();

  useEffect(()=>{
if(user){
  navigate("/")
}
  },[user,navigate])
  const handlesubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      email: email,
      password: password,
    };

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST", 
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });
/* 
🔹 What fetch does here:
body: JSON.stringify(newUser)


fetch requires the body to be a string (or FormData, Blob, etc.).

So yes ✅ — you must convert your JS object (newUser) into a string → that’s why JSON.stringify is used.

🔹 What the server receives

Because you also set:

headers: { "Content-Type": "application/json" }


The server knows: “This body is JSON.”

Spring Boot (with @RequestBody) will automatically parse the JSON string back into a Java object.

🔹 What res.json() does

The server’s response comes as raw text (string).

Calling await res.json() tells fetch: “Parse this string as JSON and give me a JS object.”

So:

Request: You send a JSON string → server parses it.

Response: You get a string → res.json() parses it into a JS object.

✅ In short:

Request body → must be a string (you send JSON).
Response → comes back as string, and you use res.json() to convert to JS object.*/

      if (res.ok) {
        const data = await res.json();
        console.log(data);
        if (data.name === "-1") {
          alert("Unknown email or password");
        } else {
          setUser(data);
           localStorage.setItem("USER",JSON.stringify(data));
          alert("Login Successful!");
          navigate("/");
          console.log("u")
        }
      } else {
        alert("Server Error!");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    !user&&(
    <form onSubmit={handlesubmit}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPass(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>)
  );
}
