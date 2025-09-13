import { useState } from "react";
import { arrowRight } from "../assets/icons";
import Button from "../components/Button";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }

    // Simulate submission
    console.log("Subscribed with:", email);
    setSubmitted(true);
    setError("");
    setEmail("");
  };

  return (
    <section
      id="contact-us"
      className="max-container flex justify-between items-center max-lg:flex-col gap-10"
    >
      <h3 className="text-4xl leading-[68px] lg:max-w-md font-palanquin font-bold">
        Sign Up for <span className="text-blue-600"> Updates </span>& Newsletter
      </h3>

      <div className="lg:max-w-[40%] w-full flex flex-col gap-3">
        <div className="flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-full">
          <input
            type="text"
            placeholder="subscribe@nike.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
          />
          <div className="flex max-sm:justify-end items-center max-sm:w-full" onClick={handleSignUp}>
            <Button label="Sign Up" fullWidth iconURL={arrowRight} />
          </div>
        </div>

        {/* Feedback messages */}
        {error && <p className="text-red-500 text-sm">{error}</p>}
        {submitted && (
          <p className="text-green-600 text-sm">
            🎉 You're subscribed! We'll keep you updated.
          </p>
        )}
      </div>
    </section>
  );
};

export default Subscribe;