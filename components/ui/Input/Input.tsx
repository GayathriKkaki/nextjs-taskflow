"use client";

import styles from "./Input.module.scss";

type InputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export default function Input({
  label,
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <div className={styles.field}>
      <label>{label}</label>

      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
