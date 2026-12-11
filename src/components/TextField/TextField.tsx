import styles from "./TextField.module.css";
import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  label?: string;
  name: string;
};

function TextField({ label, name, className, ...inputProps }: TextFieldProps) {
  return (
    <div className={styles.textField}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>
      )}
      <input
        {...inputProps}
        name={name}
        className={`${styles.input} ${className ?? ""}`}
        id={name}
      ></input>
    </div>
  );
}

export default TextField;
