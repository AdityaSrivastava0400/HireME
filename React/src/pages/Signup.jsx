import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Signup.css"
export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [confPass, setConfPass] = useState("");
  const [isRecruiter, setIsRecruiter] = useState(false); // <-- recruiter dropdown value
  const [value, setValue] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (pass === confPass) {
      setValue(false);
    } else {
      setValue(true);
    }
  }, [confPass, pass]);

  const handleSub = async (e) => {
    e.preventDefault();

    const newUser = {
      name: name,
      email: email,
      password: pass,
      recruiter: isRecruiter, // <-- send recruiter boolean
    };

    try {
      const res = await fetch("http://localhost:8080/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      console.log(newUser);

      if (res.ok) {
        const data = await res.json();
        console.log("Signup Successful:", data);
        alert("Signup Successful");
        navigate("/login");
      } else {
        alert("Server Error!");
      }
    } catch (err) {
      console.error("Error during signup:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="signup-container">
<form onSubmit={handleSub}>
      <input
        type="text"
        value={name}
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        value={pass}
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />

      <input
        type="password"
        value={confPass}
        placeholder="Confirm Password"
        onChange={(e) => setConfPass(e.target.value)}
      />

      {value && <p>Password and Confirm Password are not the same</p>}

      <label>
        Are you Recruiter?
        <select
          name="recruiter"
          value={isRecruiter}
          onChange={(e) => setIsRecruiter(e.target.value === "true")}
        >
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>
      </label>

      <button type="submit" disabled={value}>
        Sign Up
      </button>
    </form>
    </div>
    
  );
}
