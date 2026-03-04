import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserDataProvider";
import mentee_mentor_img from '../../../assets/images/Mentee_mentor_Image.png'
{/* import api from "../../../services/api.auth.service"; */ }

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshUser } = useAuth();
  console.log("login")
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); 
    {/*  const res=await api.post("auth/login", {
      email: "test@test.com",
      password: "password",
    }); */}
    // Re-fetch user AFTER login
    refreshUser();
    navigate(from, { replace: true });
  };

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <div className="bg-background flex h-[calc(100vh-140px)]" >
      
      {/* LEFT SIDE - LOGIN FORM */}
      <div className="w-1/2 flex flex-col justify-center px-16 text-accent-foreground h-full">
        <h1 className="text-4xl font-bold mb-4">Welcome back!</h1>
        <p className="mb-8">
          Get mentorship and reach your goals with <span className="font-semibold">InternHub</span>.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border placeholder-muted-foreground rounded-full outline-none focus:ring-2 focus:ring-accent-foreground"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="text-right text-sm cursor-pointer">
            Forgot Password?
          </div>

          <button
            type="submit"
            className="w-full bg-accent-foreground text-background py-3 rounded-full hover:bg-muted hover:text-accent-foreground transition cursor-pointer"
          >
            Login
          </button>
        </form>
        <p className="mt-8 text-sm text-center">
          Not a member? <span className="text-blue-600 cursor-pointer" onClick={()=>navigate('/register')}>Register now</span>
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

