import { Button as AntdButton } from 'antd';
import { ReactNode } from 'react';
import { HtmlButtonType } from 'src/constants/types';
import styles from './button.module.scss';

interface MyButtonProps {
  disabled?: boolean;
  title?: string;
  icon?: ReactNode;
  onBtnClick?: (value: any) => void;
  btnClass?:
    | 'full_btn'
    | 'filled_btn'
    | 'outlined_btn'
    | 'white_btn'
    | 'error_filled_btn'
    | 'simple_btn'
    | 'icon_btn'
    | 'grey_btn';

  loading?: boolean;
  buttonType?: HtmlButtonType;
  id?: string;
  textColor?: string;
}

const Button = ({
  title,
  icon,
  onBtnClick,
  btnClass = 'filled_btn',
  loading = false,
  disabled = false,
  buttonType = 'submit',
  id,
}: MyButtonProps) => {
  return (
    <AntdButton
      form={id}
      className={disabled ? styles.disabled_btn : styles[btnClass]}
      onClick={onBtnClick}
      loading={loading}
      htmlType={buttonType}
      disabled={disabled}
    >
      <span className={styles.btn_child}>
        {icon}
        {title}
      </span>
    </AntdButton>
  );
};

export default Button;
