"use client";

import { useState, type FormEvent } from "react";
import { Button } from "./Button";

interface TopicFormProps {
  label: string;
  placeholder: string;
  submitLabel: string;
  maxLength: number;
  disabled: boolean;
  onSubmit: (topic: string) => void;
}

/** A topic text field and the "Quiz Me" button. Enter submits. */
export function TopicForm({ label, placeholder, submitLabel, maxLength, disabled, onSubmit }: TopicFormProps) {
  const [topic, setTopic] = useState("");
  const trimmed = topic.trim();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (trimmed && !disabled) onSubmit(trimmed);
  };

  return (
    <form className="sm-topic" onSubmit={submit}>
      <label htmlFor="sm-topic-input" className="sm-sr-only">
        {label}
      </label>
      <input
        id="sm-topic-input"
        className="sm-field"
        type="text"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete="off"
        enterKeyHint="go"
        disabled={disabled}
      />
      <Button type="submit" variant="primary" disabled={disabled || !trimmed}>
        {submitLabel}
      </Button>
    </form>
  );
}
