import { useState } from "react";
import { useNavigate } from "react-router-dom";
import mentee_mentor_img from '../../../assets/images/Mentee_mentor_Image.png'
{/* import api from "../../../services/api.auth.service"; */ }

export function Signup() {
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    {/*  const res=await api.post("auth/register", {
      first_name: "Andor",
      last_name: "Tech",
      email: "test@test.com",
      password: "password",
    }); */}
    // Re-fetch user AFTER login
    navigate("/activate");
  };

  const [firstName, setFirstName] = useState<string>("")
  const [lastName, setLastName] = useState<string>("")
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <div className="bg-background flex h-[calc(100vh-140px)]" >

      {/* LEFT SIDE - LOGIN FORM */}
      <div className="w-1/2 flex flex-col justify-center text-accent-foreground h-full px-16">
        <h1 className="text-4xl font-bold mb-4">Welcome back!</h1>
        <p className="mb-8">
          Get mentorship and reach your goals with <span className="font-semibold">InternHub</span>.
        </p>
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="text"
            placeholder="First Name"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />


          <input
            type="text"
            placeholder="Email"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-accent-foreground text-background py-3 rounded-full hover:bg-muted hover:text-accent-foreground transition"
          >
            Register
          </button>
        </form>
        <p className="mt-8 text-sm text-center">
          Already a member? <span className="text-blue-600 cursor-pointer" onClick={()=>navigate('/login')}>Login here</span>
        </p>
      </div>

      {/* RIGHT SIDE - ILLUSTRATION */}
      <div className="w-1/2 h-full">
        <img
          src={mentee_mentor_img}
          alt="Mentor and mentee"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
