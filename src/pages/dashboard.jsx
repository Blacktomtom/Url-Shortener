import { useEffect } from "react";
import { authService } from "../services/auth.service";
import { toast } from "sonner";
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import FsLoader from "../components/fs-loader";
import Shortner from "../components/shortner";

export default function Dashboard({ user, setUser }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getUser() {
      if (user) return;

      setLoading(true);
      try {
        const res = await authService.getUser();
        setUser(res.data.user);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    }
    getUser();
  }, []);

  return loading ? (
    <FsLoader message="User loading..." />
  ) : !user ? (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <p>User not authenticated</p>
        <div className="nav-actions">
          <Link to="/auth" className="btn">
            Signin
          </Link>
        </div>
      </div>
    </div>
  ) : (
    <>
      <Navbar user={user} setUser={setUser} />

      <Shortner user={user} />
    </>
  );
}
