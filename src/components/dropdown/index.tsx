import { Select, Typography } from 'antd';
import { CSSProperties, KeyboardEventHandler } from 'react';
import { DownArrow } from 'src/assets/svg';
import Colors from 'src/themes/colors';

const { Text } = Typography;

interface dropdownProps {
  title?: string;
  style?: CSSProperties;
  options?: Array<{ value?: string; label?: string; disabled?: boolean }> | [];
  placeholder?: string;
  onChange?: any;
  value: string;
  disabled?: boolean;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement> | undefined;
  onBlur?: () => void;
  filterOption?: any;
  showSearch?: boolean;
  allowClear?: boolean;
  onClear?: () => void;
}

const PhDropDown = ({
  style,
  options,
  placeholder = 'Select',
  onChange,
  value,
  disabled,
  onKeyDown,
  onBlur,
  filterOption,
  showSearch,
  allowClear,
  onClear,
}: dropdownProps) => {
  return (
    <>
      <Select
        placeholder={placeholder}
        style={style}
        value={value}
        disabled={disabled}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onChange={(val) => {
          onChange(val);
        }}
        filterOption={filterOption}
        suffixIcon={<DownArrow fill={Colors.black} />}
        options={options}
        showSearch={showSearch}
        allowClear={allowClear}
        onClear={onClear}
      />
    </>
  );
};

export default PhDropDown;
