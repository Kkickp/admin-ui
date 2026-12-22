import React, { useEffect, useState } from "react";
import axios from "axios";

function Form() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [goals, setGoals] = useState({});

  const fetchGoals = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://jwt-auth-eight-neon.vercel.app/goals",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log(response.data);
      setGoals(response.data.data[0] || {});
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://jwt-auth-eight-neon.vercel.app/login",
        { email, password },
      );

      console.log(response.data);
      localStorage.setItem("token", response.data.refreshToken);
      fetchGoals();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="email" className="block mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-2 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block mb-1">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 rounded-md"
          />
        </div>
        <br />
        <input type="submit" value="send" className="bg-gray-200 p-2" />
      </form>

      <div className="mt-6">
        <p>Present Amount: {goals?.present_amount ?? "-"}</p>
        <p>Target Amount: {goals?.target_amount ?? "-"}</p>
      </div>
    </div>
  );
}

export default Form;
