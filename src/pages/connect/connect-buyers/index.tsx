import { Spin, Typography } from 'antd';
import React from 'react';
import { useSelector } from 'react-redux';
import { ConnectListing } from 'src/components/connect-listing';
import { conversationsLoading } from 'src/store/selectors/features/conversations';

const { Text } = Typography;

export const ConnectBuyers: React.FC = () => {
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
