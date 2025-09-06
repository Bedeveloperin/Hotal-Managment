import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const LoginForm = () => {
  const [role, setRole] = useState("customer");
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(role);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white shadow-lg rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-bold text-mauve">Login</h2>
      <div>
        <label className="block text-sm mb-2">Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border rounded-lg px-3 py-2">
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <button type="submit" className="w-full bg-rose text-white py-2 rounded-lg hover:bg-mauve">
        Login as {role}
      </button>
    </form>
  );
};

export default LoginForm;
