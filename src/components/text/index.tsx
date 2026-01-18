import { Typography } from 'antd';
import Styles from './text.module.scss';
const { Text } = Typography;

interface textProps {
  children?: string;
  classType?: 'typography' | 'typography-color' | 'auth-typography';
  onClick?: any;
}

const PHTextUnderline = ({
  children,
  classType = 'typography',
  onClick,
}: textProps) => {
  return (
    <Text onClick={onClick} className={Styles[classType]}>
      {children}
    </Text>
  );
};

export default PHTextUnderline;
