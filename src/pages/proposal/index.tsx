import { EyeFilled } from '@ant-design/icons';
import { Dropdown, Input, Menu, Modal, Spin, Typography } from 'antd';
import Table, { ColumnsType } from 'antd/es/table';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router-dom';
import { Search } from 'src/assets/svg';
import { PhBadge } from 'src/components/badge';
import Button from 'src/components/button';
import { modalRef } from 'src/components/connect-listing';
import { PhModal } from 'src/components/modal';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { SimpleTable } from 'src/components/simple-table';
import { StatusTag } from 'src/components/status-tag';
import TableButtons from 'src/components/table-button';
import { validatePermission } from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { ROLES } from 'src/constants/roles';
import { PERMISSIONS_SLUG, PROPOSALFILTER } from 'src/constants/status-types';
import { DataType } from 'src/constants/types';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import {
  getProposalData,
  getProposalLoading,
} from 'src/store/selectors/features/proposal';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';

const { Text } = Typography;

export const Proposal: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const initialData: any = useSelector(getUserData);
  const data: any = useSelector(getProposalData);
  const loading = useSelector(getProposalLoading);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [filterType, setFilterType] = useState<null | PROPOSALFILTER>(null);
  const [initialFilter, setInitialFilter] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [facilityTable, setFacilityTable] = useState([]);
  const facilityModalRef = useRef<modalRef | null>(null);
  const userPermissions: any = useSelector(getUserData);

  const changeStatus = (status: PROPOSALFILTER, id: string, orgId: string) => {
    dispatch(
      RequestAppAction.proposalStatus({
        status: status,
        orgId: orgId,
        id: id,
        cbSuccess: () => {
          dispatch(
            RequestAppAction.fetchProposalCount({
              id: userData?.id,
              meta: { page: 1, limit: limit, status: PROPOSALFILTER.ACTIVE },
            })
          );
          const meta: {
            page: number;
            limit?: number;
            search?: string;
            status?: PROPOSALFILTER;
          } = {
            page: page,
            limit: limit,
          };
          if (searchInput.length > 0) {
            data['search'] = searchInput;
          }
          if (filterType) {
            meta['status'] = filterType;
          }

          if (initialFilter) {
            dispatch(
              RequestAppAction.getProposalListing({
                id: userData?.id,
                meta: meta,
              })
            );
          }
          DisplayNotification({
            message: t('message.success'),
            type: 'success',
          });
        },
        cbFailure: (e: string) => {
          DisplayNotification({ message: e, type: 'error' });
        },
      })
    );
  };

  const columns: ColumnsType<DataType> = [
    {
      title: t('tableColumns.proposalName'),
      dataIndex: 'name',
      key: 'name',
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title:
        userData?.type === ROLES?.BUYER ? t('tableColumns.supplierName') : t('tableColumns.facilityName'),
      dataIndex:
        userData?.type === ROLES?.BUYER ? 'user' : 'proposalOrganization',
      key: userData?.type === ROLES?.BUYER ? 'user' : 'proposalOrganization',
      render: (text) => {
        return (
          <span>
            {userData?.type !== ROLES?.BUYER ? (
              <span className="d-flex align-items-center justify-content-start">
                {text?.length > 0 ? (
                  <>
                    {text?.length === 1 ? (
                      text?.map((i: any) => (
                        <PhBadge
                          type={i?.organization?.name}
                          style={'serviceCategory'}
                        />
                      ))
                    ) : (
                      <div
                        onClick={(e) => (
                          e.stopPropagation(),
                          setFacilityTable(text),
                          setTimeout(() => {
                            facilityModalRef.current?.openModal(
                              t('proposal.facilities')
                            );
                          }, 100)
                        )}
                        className="d-flex"
                      >
                        <PhBadge
                          type={text[0]?.organization?.name}
                          style={'serviceCategory'}
                        />

                        <div
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            marginLeft: '0.4rem',
                          }}
                        >
                          +{text?.length - 1}... {<EyeFilled />}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  '-'
                )}
              </span>
            ) : (
              <Text>{text ? text?.name : '-'}</Text>
            )}
          </span>
        );
      },
    },
    {
      title: t('tableColumns.type'),
      dataIndex: 'type',
      key: 'type',
      render: (tags: string[]) => <span>{StatusTag(tags)}</span>,
    },
    {
      title: t('tableColumns.status'),
      dataIndex: 'proposalOrganization',
      key: 'proposalOrganization',
      render: (text, record: any) => (
        <span>
          {userData?.type === ROLES.SUPPLIER ? (
            <span>
              {text?.length === 1 ? (
                StatusTag(text[0]?.status)
              ) : (
                <div
                  onClick={(e) => (
                    e.stopPropagation(),
                    setFacilityTable(text),
                    setTimeout(() => {
                      facilityModalRef.current?.openModal(
                        t('proposal.facilities')
                      );
                    }, 100)
                  )}
                  className="d-flex"
                >
                  {StatusTag(text[0]?.status)}

                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      marginLeft: '0.4rem',
                    }}
                  >
                    +{text?.length - 1}... {<EyeFilled />}
                  </div>
                </div>
              )}
            </span>
          ) : (
            <>
              {text[0]?.status?.toString() === PROPOSALFILTER.ACTIVE ? (
                <div onClick={(e) => e.stopPropagation()}>
                  <Dropdown
                    trigger={['click']}
                    disabled={
                      !validatePermission(
                        userPermissions?.role,
                        PERMISSIONS_SLUG.UPDATE_PROPOSALS_BY_ID,
                        userPermissions?.createdBy
                      )
                    }
                    overlay={
                      <Menu>
                        <Menu.Item
                          onClick={() => {
                            changeStatus(
                              PROPOSALFILTER.ACCEPTED,
                              record?.id,
                              record?.proposalOrganization[0]?.organization?.id
                            );
                          }}
                          key="1"
                        >
                          {StatusTag(PROPOSALFILTER.ACCEPT)}
                        </Menu.Item>
                        <Menu.Item
                          onClick={() => {
                            changeStatus(
                              PROPOSALFILTER.REJECTED,
                              record?.id,
                              record?.proposalOrganization[0]?.organization?.id
                            );
                          }}
                          key="2"
                        >
                          {StatusTag(PROPOSALFILTER.REJECT)}
                        </Menu.Item>
                      </Menu>
                    }
                    arrow
                  >
                    <span>{StatusTag(text[0]?.status)}</span>
                  </Dropdown>
                </div>
              ) : (
                <span>{StatusTag(text[0]?.status)}</span>
              )}
            </>
          )}
        </span>
      ),
    },
  ];

  useEffect(() => {
    dispatch(RequestAppAction.fetchGetUser({ id: userData?.id }));
  }, []);

  const tableButtons = [
    {
      title: t('proposal.allProposals'),
      onPress: () => {
        setPage(1);
        setFilterType(null);
      },
    },
    {
      title: t('proposal.active'),
      onPress: () => {
        setPage(1);
        setFilterType(PROPOSALFILTER.ACTIVE);
      },
    },
    {
      title: t('proposal.accepted'),
      onPress: () => {
        setPage(1);
        setFilterType(PROPOSALFILTER.ACCEPTED);
      },
    },
    {
      title: t('proposal.rejected'),
      onPress: () => {
        setPage(1);
        setFilterType(PROPOSALFILTER.REJECTED);
      },
    },
  ];

  useEffect(() => {
    const meta: {
      page: number;
      limit?: number;
      search?: string;
      status?: PROPOSALFILTER;
    } = {
      page: page,
      limit: limit,
    };
    if (searchInput.length > 0) {
      data['search'] = searchInput;
    }
    if (filterType) {
      meta['status'] = filterType;
    }

    if (initialFilter) {
      dispatch(
        RequestAppAction.getProposalListing({
          id: userData?.id,
          meta: meta,
        })
      );
    }
  }, [filterType]);

  const tabButtons =
    initialData?.type === ROLES.BUYER
      ? [{ title: t('proposal.procureBidsTab') }]
      : [{ title: t('proposal.procureProposeTab') }];

  const [currentMainTab, setCurrentMainTab] = useState(tabButtons[0].title);
  const [currentTab, setCurrentTab] = useState(tableButtons[0].title);

  const deleteProposal = (id: string) => {
    Modal.confirm({
      type: 'warn',
      title: t('modal.confirmProposalDelete'),
      content: t('modal.action'),
      okButtonProps: {
        style: { background: Colors.primary, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk: () => {
        dispatch(
          RequestAppAction.deleteProposal({
            id: id,
            cbSuccess: () => {
              const meta: {
                page: number;
                limit?: number;
                search?: string;
                status?: PROPOSALFILTER;
              } = {
                page: page,
                limit: limit,
              };
              if (searchInput.length > 0) {
                data['search'] = searchInput;
              }

              if (filterType !== null) {
                data['status'] = filterType;
              }

              dispatch(
                RequestAppAction.getProposalListing({
                  id: userData?.id,
                  meta: meta,
                })
              );
              DisplayNotification({
                type: 'success',
                message: t('message.success'),
              });
            },
            cbFailure: (e: string) => {
              DisplayNotification({
                type: 'error',
                message: e,
              });
            },
          })
        );
      },
    });
  };

  useEffect(() => {
    return () => {
      setInitialFilter(false);
    };
  }, []);

  useEffect(() => {
    const search = setTimeout(() => {
      const meta: {
        page: number;
        limit?: number;
        search?: string;
        status?: PROPOSALFILTER;
      } = {
        page: page,
        limit: limit,
      };
      if (searchInput.length > 0) {
        meta['search'] = searchInput;
      }
      if (filterType !== null) {
        meta['status'] = filterType;
      }
      dispatch(
        RequestAppAction.getProposalListing({
          id: userData?.id,
          meta: meta,
          cbSuccess: () => {
            setInitialFilter(true);
          },
        }),
        setListLoading(false)
      );
    }, 800);

    return () => {
      clearTimeout(search);
    };
  }, [searchInput]);

  const onClickRow = (record: any) => {
    if (
      validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.READ_PROPOSALS_BY_ID,
        userPermissions?.createdBy
      )
    ) {
      const path = generatePath(ROUTES.VIEWPROPOSAL.replace(':id', record.id));
      navigate(path, {
        state: {
          id: record.id,
          status: record.status,
        },
      });
    }
  };
  const onClickEditRow = (record: any) => {
    const path = generatePath(ROUTES.EDITPROPOSAL.replace(':id', record.id));
    navigate(path, {
      state: {
        data: record,
      },
    });
  };

  const columnsFacility: ColumnsType<DataType> = [
    {
      title: t('tableColumns.facilityName'),
      dataIndex: 'organization',
      key: 'organization',
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text?.name : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.status'),
      dataIndex: 'status',
      key: 'status',
      render: (text) => (
        <span>
          <Text>{text ? StatusTag(text) : '-'}</Text>
        </span>
      ),
    },
  ];
  return (
    <>
      <PhModal onClose={() => setFacilityTable([])} ref={facilityModalRef}>
        <Table
          columns={columnsFacility}
          pagination={false}
          dataSource={facilityTable}
        />
      </PhModal>
      <>
        <div className="mt-4 h-100">
          <div
            style={{ height: window.innerHeight - 190 }}
            className="bg-light overflow-auto rounded-2 "
          >
            <div className="p-3 d-flex justify-content-between">
              <div className="d-flex">
                <TableButtons
                  data={tableButtons}
                  currentTab={currentTab}
                  onPress={setCurrentTab}
                />
              </div>
              <div className="d-flex  ">
                <div className="d-flex align-items-center">
                  {isSearchVisible && (
                    <div className="me-2">
                      <Input
                        placeholder={t('fields.search')}
                        value={searchInput}
                        onChange={(e) => {
                          setSearchInput(e.target.value);
                        }}
                      />
                    </div>
                  )}
                  <div
                    className="bg-background rounded-2 cursor_pointer me-2 p-2"
                    onClick={() => setIsSearchVisible(!isSearchVisible)}
                  >
                    <Search />
                  </div>
                </div>
                {initialData?.type === ROLES.SUPPLIER ? (
                  <Button
                    disabled={
                      !validatePermission(
                        userPermissions?.role,
                        PERMISSIONS_SLUG.CREATE_PROPOSALS,
                        userPermissions?.createdBy
                      )
                    }
                    onBtnClick={() => navigate(ROUTES.ADDPROPOSAL)}
                    title={t('proposal.addNewProposal')}
                  />
                ) : (
                  <></>
                )}
              </div>
            </div>
            <div style={{ marginTop: '-0.4rem' }} className="p-1 px-3 h-80">
              <Spin spinning={listLoading}>
                <SimpleTable
                  checkBox="false"
                  columns={columns}
                  onClickRow={onClickRow}
                  disableDelete={
                    !validatePermission(
                      userPermissions?.role,
                      PERMISSIONS_SLUG.DELETE_PROPOSALS_BY_ID,
                      userPermissions?.createdBy
                    )
                  }
                  disableEdit={
                    !validatePermission(
                      userPermissions?.role,
                      PERMISSIONS_SLUG.UPDATE_PROPOSALS_BY_ID,
                      userPermissions?.createdBy
                    )
                  }
                  onEditRow={onClickEditRow}
                  deleteRow={deleteProposal}
                  onChangePage={(e: number) => {
                    const meta: {
                      page: number;
                      search?: string;
                      limit: number;
                      status?: PROPOSALFILTER;
                    } = {
                      page: e,
                      limit: limit,
                    };

                    if (searchInput?.length > 0) {
                      meta['search'] = searchInput;
                    }

                    if (filterType !== null) {
                      meta['status'] = filterType;
                    }
                    dispatch(
                      RequestAppAction.getProposalListing({
                        id: userData?.id,
                        meta,
                        cbSuccess: () => {
                          setPage(e);
                        },
                      })
                    );
                  }}
                  data={data?.items ?? []}
                  totalPages={data?.meta?.totalItems}
                  currentPage={page}
                  actions={userData?.type === ROLES.BUYER ? 'null' : 'true'}
                  loading={loading}
                  key={'1'}
                />
              </Spin>
            </div>
          </div>
        </div>
      </>
    </>
  );
};
