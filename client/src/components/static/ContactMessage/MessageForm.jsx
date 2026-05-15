import React, { useState } from "react";
import { apiRequest } from "../../../utils/api";
import { showMessageSentToast } from "../../../utils/showMessageSentToast";
import { showError } from "../../../utils/appToast";

const Messageform = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await apiRequest("/api/messages", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      showMessageSentToast();
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      showError(err.message || "Failed to send message", "contact-msg-error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="mform" onSubmit={handleSubmit}>
      <h1>Send Us Message</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        name="message"
        placeholder="Enter your message"
        rows="5"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? "SENDING..." : "Send Message"}
      </button>
    </form>
  );
};

export default Messageform;
