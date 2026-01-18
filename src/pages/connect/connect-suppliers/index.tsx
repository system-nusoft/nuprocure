import { Spin, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React from 'react';
import { useSelector } from 'react-redux';
import { ConnectListing } from 'src/components/connect-listing';
import { StatusTag } from 'src/components/status-tag';
import { DataType } from 'src/constants/types';
import { conversationsLoading } from 'src/store/selectors/features/conversations';

const { Text } = Typography;

export const columns: ColumnsType<DataType> = [
  {
    title: 'No.',
    dataIndex: 'id',
    key: 'id',
    render: (text: string) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'designation',
    dataIndex: 'designation',
    key: 'designation',
    render: (text) => (
      <span className="ms-4">
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'department',
    dataIndex: 'department',
    key: 'department',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'facility name',
    dataIndex: 'facility',
    key: 'facility',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'member since',
    dataIndex: 'memberSince',
    key: 'memberSince',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'status',
    dataIndex: 'status',
    key: 'status',
    render: (tags: string[]) => <span>{StatusTag(tags)}</span>,
  },
];

export const ConnectSuppliers: React.FC = () => {
  const isLoading = useSelector(conversationsLoading);

  return (
    <>
      <>
        <Spin spinning={isLoading}>
          <div>
            <ConnectListing />
          </div>
        </Spin>
      </>
    </>
  );
};
