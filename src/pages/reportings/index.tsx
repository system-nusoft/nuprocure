import { Input, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'src/assets/svg';
import { SimpleTable } from 'src/components/simple-table';
import TableButtons from 'src/components/table-button';
import { newUserType } from 'src/constants/types';

import { useDispatch, useSelector } from 'react-redux';
import { DisplayNotification } from 'src/components/notification/notification';
import { options } from 'src/services/helper-functions';
import {
  getReportingsData,
  getReportingsLoading,
} from 'src/store/selectors/features/reportings';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;


export const Reportings: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const reportings: any = useSelector(getReportingsData);
  const [data, setData] = useState<any>(reportings);
  const [isSearchVisible, setSearchVisible] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const isLoading = useSelector(getReportingsLoading);

  const columns: ColumnsType<newUserType> = [
    {
      title: t('tableColumns.sender'),
      dataIndex: 'sender',
      key: 'sender',
      className: `${styles.table_header_text} px-4`,
      render: (supplier) => (
        <span>
          <Text>{supplier ? supplier : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.recipient'),
      dataIndex: 'recipient',
      key: 'recipient',
      className: styles.table_header_text,
      render: (text: any) => {
        return (
          <span>
            <Text className={styles.toLowercase}>{text}</Text>
          </span>
        );
      },
    },
    {
      title: t('tableColumns.sentOn'),
      dataIndex: 'sentAt',
      key: 'sentAt',
      fixed: 'left',
      className: styles.table_header_text,
      render: (date: any) => {
        const newDate = new Date(date);
        return (
          <span>
            <Text>{newDate.toLocaleDateString('en-US', options)}</Text>
          </span>
        );
      },
    },
    {
      title: t('tableColumns.count'),
      dataIndex: 'count',
      key: 'count',
      className: styles.table_header_text,
      render: (text) => (
        <span>
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
  ];

  useEffect(() => {
    const obj = {
      search: searchInput.trim(),
      page: currentPage,
    };
    const debounceTimeout = setTimeout(() => {
      dispatch(
        RequestAppAction.fetchReportings({
          data: obj,
          cbFailure: (message: string) => {
            DisplayNotification({
              type: 'error',
              message: message,
            });
          },
        })
      );
    }, 1000);
    return () => {
      clearTimeout(debounceTimeout);
    };
  }, [searchInput]);

  useEffect(() => {
    dispatch(
      RequestAppAction.fetchReportings({
        page: currentPage,
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  }, []);

  useEffect(() => {
    setData(reportings ? reportings : []);
  }, [reportings]);

  const handleInputChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const toggleSearchVisibility = () => {
    setSearchVisible(!isSearchVisible);
  };

  return (
    <>
      <div
        style={{
          overflowY: 'auto',
          overflow: 'hidden',
          height: window.innerHeight - 180,
        }}
        className={` ${styles.main_view}`}
      >
        <div className="bg-light p-3 h-100 rounded-1">
          <div
            style={{ paddingBottom: '1rem' }}
            className="row d-flex justify-content-between"
          >
            <div className="col-auto d-flex d-row">
              <TableButtons
                data={[{ title: t('reportings.heading') }]}
                currentTab={t('reportings.heading')}
              />
            </div>
            <div className="col-auto d-flex d-row align-items-center">
              {isSearchVisible && (
                <div className="me-4">
                  <Input
                    placeholder={t('fields.search')}
                    value={searchInput}
                    onChange={handleInputChange}
                  />
                </div>
              )}
              <div
                className={`bg-background rounded-2 cursor_pointer p-2 "`}
                onClick={toggleSearchVisibility}
              >
                <Search />
              </div>
            </div>
          </div>

          <div className="w-100">
            <SimpleTable
              columns={columns}
              data={data ?? []}
              totalPages={1}
              loading={isLoading}
              actions={'null'}
              checkBox={'false'}
            />
          </div>
        </div>
      </div>
    </>
  );
};
