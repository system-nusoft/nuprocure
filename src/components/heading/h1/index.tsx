import { Typography } from 'antd';
import style from './styles.module.scss';
const { Text } = Typography;
interface HeadingProps {
  className?: string;
  children?: ReactNode;
}

const Heading1 = ({ className = 'title', children }: HeadingProps) => {
  return (
    <Text className={`${className} ${style.heading_class}`}>{children}</Text>
  );
};

export default Heading1;
