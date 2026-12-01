import styles from "./TextArea.module.css";
import type { ComponentProps } from "react";

type TextAreaProps = ComponentProps<"textarea"> & {
  label: string;
  name: string;
};

function TextArea({ label, name, className, ...textAreaProps }: TextAreaProps) {
  return (
    <div className={styles.textAreaWrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>
      <textarea
        {...textAreaProps}
        name={name}
        className={`${styles.textArea} ${className ?? ""}`}
        id={name}
      ></textarea>
    </div>
  );
}

export default TextArea;
