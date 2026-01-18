import { Form, Input } from 'antd';
import { CSSProperties, FormEventHandler } from 'react';
import styles from './input-form.module.scss';

interface inputProps {
  className?: string;
  label?: string | ReactNode;
  name?: string;
  rules?: any;
  placeholder?: string;
  colon?: boolean;
  labelCol?: { span: number };
  type?: 'password' | 'search' | 'default';
  customLabel?: ReactNode;
  style?: CSSProperties;
  initialValue?: any;
  onChange?: any;
  disabled?: boolean;
  multiple?: boolean;
  onlyNumbers?: boolean;
  maxLength?: number;
  required?: boolean;
  onInput?: FormEventHandler<HTMLInputElement> | undefined;
  mobileNumber?: boolean;
  whiteLabel?: boolean;
  autoComplete?: string;
  authText?: boolean;
}

export const InputForm = ({
  className,
  rules,
  placeholder,
  label,
  name,
  colon = false,
  labelCol = { span: 24 },
  type = 'default',
  customLabel,
  style,
  initialValue,
  disabled,
  onChange,
  multiple = false,
  onlyNumbers,
  required,
  maxLength,
  onInput,
  mobileNumber,
  whiteLabel,
  autoComplete,
  authText
}: inputProps) => {
  const retrunLabelType = () => {
    if (label) {
      return (
        <span
          className={authText ? styles.auth_text : whiteLabel ? styles?.form_label_white : styles.form_label}
        >
          {label}
        </span>
      );
    }

    if (customLabel) {
      return customLabel;
    }

    return '';
  };

  return (
    <Form.Item
      name={name}
      label={retrunLabelType()}
      labelCol={labelCol}
      colon={colon}
      required={required}
      initialValue={initialValue}
      style={style}
      className={`${className} ${styles.form}`}
      rules={rules}
    >
      {type === 'password' ? (
        <Input.Password
          onChange={onChange}
          type="password"
          placeholder={placeholder}
        />
      ) : (
        <Input
          disabled={disabled}
          onInput={onInput}
          multiple={multiple}
          autoComplete={autoComplete}
          onChange={onChange}
          type={type}
          maxLength={maxLength}
          placeholder={placeholder}
          onKeyDown={(event) => {
            if (onlyNumbers) {
              if (
                !/[0-9]/.test(event.key) &&
                event.key !== 'ArrowLeft' &&
                event.key !== 'ArrowRight'
              ) {
                if (event.key !== 'Backspace') event.preventDefault();
              }
            } else if (mobileNumber) {
              if (
                !/[0-9]/.test(event.key) &&
                event.key !== 'ArrowLeft' &&
                event.key !== 'ArrowRight' &&
                event.key !== '+' &&
                event.key !== '-'
              ) {
                if (event.key !== 'Backspace') event.preventDefault();
              }
            }
          }}
        />
      )}
    </Form.Item>
  );
};
