import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './styles.module.scss';
interface inputProps {
  type?: 'password' | 'search' | 'default';
  placeholder?: string;
}

const PHInput: React.FC<inputProps> = ({ type = 'default', placeholder }) => {
  if (type === 'password') {
    return <Input.Password placeholder="Password" />;
  }

  if (type === 'search') {
    return (
      <Input
        size="small"
        type="search"
        className={`bg-background ${styles.input}`}
        prefix={<SearchOutlined className="py-2 bg-background p-1 me-2" />}
      />
    );
  }

  return (
    <>
      <Input placeholder={placeholder} />
    </>
  );
};

export default PHInput;
