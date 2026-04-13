import React, { useEffect, useState } from "react";
import axios from "axios";

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [role, setRole] = useState("user");

  useEffect(() => {
    fetchFAQs();
  }, [role]);

  const fetchFAQs = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/faqs/${role}`
    );
    setFaqs(res.data);
  };

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.heading}>💬 FAQ Dashboard</h1>

        {/* Role Selector */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={styles.select}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="receptionist">Receptionist</option>
          <option value="accountant">Accountant</option>
        </select>

        {/* FAQ Cards */}
        {faqs.map((faq, index) => (
          <div key={faq.id} style={styles.card}>
            <div style={styles.question} onClick={() => toggle(index)}>
              <span>{faq.question}</span>
              <span style={styles.icon}>
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            <div
              style={{
                ...styles.answer,
                maxHeight: openIndex === index ? "150px" : "0px",
                padding: openIndex === index ? "15px" : "0 15px",
              }}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "60%",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  select: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
  },
  card: {
    borderRadius: "10px",
    marginBottom: "12px",
    overflow: "hidden",
    background: "#f9fafc",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "0.3s",
  },
  question: {
    padding: "15px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "600",
    color: "#333",
  },
  answer: {
    overflow: "hidden",
    transition: "all 0.3s ease",
    color: "#555",
    lineHeight: "1.5",
  },
  icon: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#667eea",
  },
};

export default FAQ;
