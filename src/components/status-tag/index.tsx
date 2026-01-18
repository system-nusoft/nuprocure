import { Badge, Tag, Typography } from 'antd';
import { PROPOSALFILTER, STATUS } from 'src/constants/status-types';
import styles from './status-styles.module.scss';

const { Text } = Typography;

export const StatusTag = (tags: string[] | string) => {
  return (
    <>
      {tags?.toString() === STATUS.ACTIVE ? (
        <Tag color="success" icon={<Badge className="me-1" status="success" />}>
          <Text className={styles.status_text_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : tags?.toString() === STATUS.INACTIVE ? (
        <Tag color="red" icon={<Badge className="me-1" status="error" />}>
          <Text className={styles.status_text_In_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : tags?.toString() === PROPOSALFILTER.REJECTED ? (
        <Tag color="red" icon={<Badge className="me-1" status="error" />}>
          <Text className={styles.status_text_In_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : tags?.toString() === PROPOSALFILTER.ACCEPTED ? (
        <Tag color="success" icon={<Badge className="me-1" status="success" />}>
          <Text className={styles.status_text_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : tags?.toString() === PROPOSALFILTER.REJECT ? (
        <Tag color="red" icon={<Badge className="me-1" status="error" />}>
          <Text className={styles.status_text_In_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : tags?.toString() === PROPOSALFILTER.ACCEPT ? (
        <Tag color="success" icon={<Badge className="me-1" status="success" />}>
          <Text className={styles.status_text_Active}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      ) : (
        <Tag color="yellow" icon={<Badge className="me-1" status="warning" />}>
          <Text className={styles.status_text_Pending}>
            {tags?.toString().toUpperCase()}
          </Text>
        </Tag>
      )}
    </>
  );
};
