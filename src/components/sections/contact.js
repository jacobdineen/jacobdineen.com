import React, { useState } from "react"
import styled from "styled-components"

const StyledContactSection = styled.section`
  width: 100%;
  max-width: none;
  margin: 0;
  text-align: left;
  padding: 0;
  position: relative;
  z-index: 10;

  .lede {
    margin: 0 0 24px;
    max-width: 58ch;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.94rem;
    line-height: 1.65;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      }
    }
  }

  .row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0 16px;
    width: 100%;

    @media (min-width: 600px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  .gotcha {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    max-width: 620px;
    margin: 0;
    padding: 0;
  }

  label {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: left;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-family: var(--font-mono);
  }

  input,
  textarea {
    width: 100%;
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-size: 0.94rem;
    padding: 11px 14px;
    margin-top: 6px;
    text-align: left;
    transition: border-color 0.15s ease, background-color 0.15s ease;
    font-family: var(--font-sans);
    border-radius: 5px;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    }
  }

  textarea {
    min-height: 140px;
    resize: vertical;
    line-height: 1.6;
  }

  .button-group {
    display: flex;
    justify-content: flex-start;
    gap: 12px;
    margin-top: 6px;
    width: 100%;
  }

  button[type="submit"] {
    background: ${({ theme }) => theme.colors[theme.mode].accent};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].accent};
    color: #faf8f4;
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 500;
    padding: 10px 22px;
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease;
    border-radius: 5px;

    &:hover {
      background: ${({ theme }) => theme.colors[theme.mode].accentHover};
      border-color: ${({ theme }) => theme.colors[theme.mode].accentHover};
    }

    &:active {
      transform: translateY(1px);
    }

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none;
    }
  }

  .form-status {
    margin-top: 18px;
    max-width: 620px;
    padding: 12px 16px;
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(42, 98, 88, 0.08)"
        : "rgba(118, 192, 179, 0.12)"};
    color: ${({ theme }) => (theme.mode === "light" ? "#2a6258" : "#76c0b3")};
    font-size: 0.88rem;
    font-weight: 500;
    font-family: var(--font-sans);
    border-radius: 5px;
    border: 1px solid
      ${({ theme }) =>
        theme.mode === "light"
          ? "rgba(42, 98, 88, 0.25)"
          : "rgba(118, 192, 179, 0.3)"};
    text-align: left;

    &.error {
      background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      border-color: ${({ theme }) => theme.colors[theme.mode].accentBorder};
    }

    a {
      color: inherit;
      text-decoration: underline;
    }
  }
`

const ENDPOINT = "https://formspree.io/f/xkgwgjqn"
const EMPTY = { name: "", email: "", message: "" }

const Contact = () => {
  const [fields, setFields] = useState(EMPTY)
  const [status, setStatus] = useState("idle")

  const handleChange = e => {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus("sending")
    const data = new FormData(e.target)
    data.append("_subject", `jacobdineen.com: message from ${fields.name}`)
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      })
      if (!res.ok) throw new Error(String(res.status))
      setFields(EMPTY)
      setStatus("sent")
    } catch (err) {
      setStatus("error")
    }
  }

  return (
    <StyledContactSection id="contact">
      <h2 className="section-heading">Get In Touch</h2>
      <p className="lede">
        Questions about a paper, or interested in collaborating? Send a note
        below or email <a href="mailto:jdineen@asu.edu">jdineen@asu.edu</a>.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <label>
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={fields.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={fields.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            value={fields.message}
            onChange={handleChange}
            required
          />
        </label>
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="gotcha"
        />
        <div className="button-group">
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </div>
      </form>
      <div role="status" aria-live="polite">
        {status === "sent" && (
          <p className="form-status">Thanks, your message was sent.</p>
        )}
        {status === "error" && (
          <p className="form-status error">
            The message didn&apos;t go through. Please email{" "}
            <a href="mailto:jdineen@asu.edu">jdineen@asu.edu</a> instead.
          </p>
        )}
      </div>
    </StyledContactSection>
  )
}

export default Contact
