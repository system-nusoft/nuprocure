import { Checkbox, Spin, Table, TableProps, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { MessageCenter, PDFIcon } from 'src/assets/svg';
import LeftArrow from 'src/assets/svg/Left.svg';
import {
  formatStringWithCommas,
  PAGINATION,
  validatePermission,
} from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { ROLES } from 'src/constants/roles';
import {
  COMPLIENCES,
  PERMISSIONS_SLUG,
  PROPOSALFILTER,
  STATUS,
} from 'src/constants/status-types';
import { options } from 'src/services/helper-functions';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import { getProposalLoading } from 'src/store/selectors/features/proposal';
import {
  viewProposalData,
  viewProposalsLoading,
} from 'src/store/selectors/features/viewProposal';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import { clearProposalData } from 'src/store/slices/features/viewProposal';
import Button from '../button';
import { DisplayNotification } from '../notification/notification';
import { ROUTES } from '../side-bar/types';
import { StatusTag } from '../status-tag';
import styles from './styles.module.scss';

const { Text } = Typography;

interface DataType {
  key: string;
  item: number;
  name: string;
  quantity: number;
  company: string;
  price: string;
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Item',
    dataIndex: 'no',
    key: 'no',
    render: (_: any, __: any, index: number) => {
      return (
        <span>
          <Text>{index + 1}</Text>
        </span>
      );
    },
  },
  {
    title: 'Product Name',
    dataIndex: 'product',
    key: 'product',
    render: (text) => (
      <span>
        <Text>{text ? text?.name : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'Quantity',
    dataIndex: 'quantity',
    key: 'quantity',
    render: (text) => (
      <span>
        <Text>{text ? formatStringWithCommas(text) : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'Price/item',
    dataIndex: 'price',
    key: 'price',
    render: (text) => (
      <span>
        <Text>{text ? `$ ${formatStringWithCommas(text)}` : '-'}</Text>
      </span>
    ),
  },
];

export const ViewProposal = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch();
  const proposalData: any = useSelector(viewProposalData);
  const isLoading = useSelector(viewProposalsLoading);
  const updateLoading = useSelector(getProposalLoading);
  const user = useSelector(getLoginData);
  const userPermissions: any = useSelector(getUserData);
  const pathname = location.pathname;

  const compliances = [
    {
      key: t('proposal.fdaClearance'),
      checked: false,
      enum: COMPLIENCES.FDACLEARANCE,
    },
    {
      key: t('proposal.9001Certified'),
      checked: false,
      enum: COMPLIENCES.CERTIFIED9008,
    },
    {
      key: t('proposal.isoCertified'),
      checked: false,
      enum: COMPLIENCES.ISOCERTIFICATION,
    },
    {
      key: t('proposal.fdaCompliance'),
      checked: false,
      enum: COMPLIENCES.FDACOMPLIANCE,
    },
  ];

  useEffect(() => {
    dispatch(
      RequestAppAction.viewProposal({
        id: location?.state?.id,
        userId: user?.id,
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
    return () => {
      dispatch(clearProposalData());
      setComp(compliances);
    };
  }, []);

  const [comp, setComp] = useState<any>(compliances);
  useEffect(() => {
    if (proposalData) {
      const arr = comp.map((i: { enum: COMPLIENCES; checked: boolean }) => {
        if (proposalData?.compliance?.includes(i?.enum)) {
          return { ...i, checked: true };
        } else {
          return i;
        }
      });
      setComp(arr);
    }
  }, [proposalData]);

  const handleRowClick = (record: any, index: any) => {
    const path = generatePath(
      ROUTES.PRODUCTDETAILS.replace(':id', record?.product?.id)
    );
    navigate(path, {
      state: {
        id: record?.product?.id,
        status: record?.status,
        index,
      },
    });
  };

  const changeStatus = (status: PROPOSALFILTER, orgId: string) => {
    dispatch(
      RequestAppAction.proposalStatus({
        status: status,
        orgId: orgId,
        id: proposalData?.id,
        cbSuccess: () => {
          dispatch(
            RequestAppAction.fetchProposalCount({
              id: user?.id,
              meta: { page: 1, limit: limit, status: PROPOSALFILTER.ACTIVE },
            })
          );
          DisplayNotification({
            message: t('message.success'),
            type: 'success',
          });
          setTimeout(() => {
            navigate(ROUTES.PROPOSAL);
          }, 1000);
        },
        cbFailure: (e: string) => {
          DisplayNotification({ message: e, type: 'error' });
        },
      })
    );
  };

  const openConversation = () => {
    dispatch(
      RequestAppAction.postConversation({
        ids: [proposalData?.user?.id],
        userId: user?.id,
        cbSuccess: (res: {
          data: {
            id: string;
            user: Array<{ id: string }>;
          };
        }) => {
          dispatch(
            setConversationId({
              conversationId: res?.data,
            })
          );

          dispatch(
            RequestAppAction.fetchConversation({
              id: user?.id,
              query: PAGINATION,
              cbSuccess: () => {
                setTimeout(() => {
                  navigate(ROUTES.MESSAGECENTER);
                }, 200);
              },
              cbFailure: (e: string) => {
                DisplayNotification({
                  message: e,
                  type: 'error',
                });
              },
            })
          );
        },
        cbFailure: (e: string) => {
          DisplayNotification({
            message: e,
            type: 'error',
          });
        },
      })
    );
  };

  const columnsFacility: ColumnsType<DataType> = [
    {
      title: 'Facilities',
      dataIndex: 'organization',
      key: 'organization',
      render: (text) => (
        <span>
          <Text>{text ? text?.name : '-'}</Text>
        </span>
      ),
    },
    {
      title: 'Status',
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
      <>
        <Spin spinning={isLoading || updateLoading}>
          <div className="mt-4 h-100">
            <div
              style={{ overflow: 'hidden', height: window.innerHeight - 190 }}
              className="bg-light rounded-2 "
            >
              <div className="p-3 m-2 g-2  d-flex justify-content-between">
                <div className="d-flex">
                  <div
                    className="d-flex align-items-center bg-background me-3 px-1 rounded cursor_pointer"
                    onClick={() => {
                      navigate(ROUTES.PROPOSAL);
                    }}
                  >
                    <img className="p-1" src={LeftArrow} />
                  </div>
                  <div>
                    <Text className={styles.heading}>{proposalData?.name}</Text>
                  </div>
                </div>
                {Array.isArray(proposalData?.proposalOrganization) &&
                  validatePermission(
                    userPermissions?.role,
                    PERMISSIONS_SLUG.UPDATE_PROPOSALS_BY_ID,
                    userPermissions?.createdBy
                  ) ? (
                  <>
                    {proposalData?.proposalOrganization[0]?.status ===
                      STATUS.ACTIVE && user?.type === ROLES.BUYER ? (
                      <div className="d-flex">
                        <div className="me-2">
                          <Button
                            onBtnClick={() => {
                              changeStatus(
                                PROPOSALFILTER.REJECTED,
                                proposalData?.proposalOrganization[0]
                                  ?.organization?.id
                              );
                            }}
                            btnClass="error_filled_btn"
                            title={t('buttons.reject')}
                          />
                        </div>
                        <Button
                          onBtnClick={() => {
                            changeStatus(
                              PROPOSALFILTER.ACCEPTED,
                              proposalData?.proposalOrganization[0]
                                ?.organization?.id
                            );
                          }}
                          title={t('buttons.accept')}
                        />
                      </div>
                    ) : proposalData?.proposalOrganization[0]?.status ===
                      STATUS.REJECTED && user?.type === ROLES.BUYER ? (
                      <>
                        <div className="d-flex">
                          <Button
                            onBtnClick={() => {
                              changeStatus(
                                PROPOSALFILTER.ACCEPTED,
                                proposalData?.proposalOrganization[0]
                                  ?.organization?.id
                              );
                            }}
                            title={t('buttons.accept')}
                          />
                        </div>
                      </>
                    ) : proposalData?.proposalOrganization[0]?.status ===
                      STATUS.ACCEPTED && user?.type === ROLES.BUYER ? (
                      <>
                        <div className="d-flex">
                          <div className="me-2">
                            <Button
                              onBtnClick={() => {
                                changeStatus(
                                  PROPOSALFILTER.REJECTED,
                                  proposalData?.proposalOrganization[0]
                                    ?.organization?.id
                                );
                              }}
                              btnClass="error_filled_btn"
                              title={t('buttons.reject')}
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <></>
                    )}
                  </>
                ) : (
                  <></>
                )}
              </div>
              <div
                style={{
                  overflowY: 'auto',
                  paddingBottom: '6rem',
                  height: window.innerHeight - 190,
                }}
              >
                <div className="col-6 border p-4 rounded mx-auto">
                  <div className="">
                    <div className="row">
                      <div className="col-3">
                        <Text className={styles.label_font}>
                          {user?.type === ROLES.SUPPLIER &&
                            proposalData?.proposalOrganization?.length === 1
                            ? t('proposal.facilityName')
                            : user?.type === ROLES.BUYER
                              ? t('proposal.supplierName')
                              : ''}
                        </Text>
                      </div>

                      <div className="col-auto d-flex">
                        {user?.type === ROLES.BUYER ? (
                          <Text className={`${styles.desc_font}`}>
                            {proposalData?.user?.name}
                          </Text>
                        ) : proposalData?.proposalOrganization?.length === 1 ? (
                          <div className="d-flex gap-1">
                            <Text className={`${styles.desc_font} d-flex`}>
                              {
                                proposalData?.proposalOrganization[0]
                                  ?.organization?.name
                              }{' '}
                            </Text>
                          </div>
                        ) : (
                          <></>
                        )}

                        {user?.type === ROLES.SUPPLIER ? (
                          <></>
                        ) : (
                          <div
                            className="cursor_pointer"
                            onClick={openConversation}
                            style={{
                              marginLeft: '0.8rem',
                              marginTop: '-0.5rem',
                            }}
                          >
                            <MessageCenter />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="row pt-4">
                      <div className="col-3">
                        <Text className={styles.label_font}>
                          {t('proposal.proposalType')}
                        </Text>
                      </div>
                      <div className="col-3">
                        <Text className={styles.desc_font}>
                          {proposalData?.type}
                        </Text>
                      </div>
                    </div>

                    <div className="row pt-4">
                      <div className="col-3">
                        <Text className={styles.label_font}>
                          {t('proposal.date')}
                        </Text>
                      </div>
                      <div className="col-3">
                        <Text className={styles.desc_font}>
                          {proposalData?.expiryDate
                            ? new Date(
                              proposalData?.expiryDate
                            ).toLocaleDateString('en-US', options)
                            : ''}
                        </Text>
                      </div>
                    </div>
                  </div>
                  {proposalData?.proposalOrganization?.length > 1 &&
                    user?.type === ROLES.SUPPLIER && (
                      <>
                        <div className="row pt-2">
                          <div className="col-12">
                            <Table
                              pagination={false}
                              columns={columnsFacility}
                              dataSource={proposalData?.proposalOrganization}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  <div className="col-12 pt-4">
                    <div className="row h-100">
                      {proposalData?.attachment?.map(
                        (item: { fileUrl: string; id: string }) => (
                          <div
                            className="col-auto  m-1 rounded-4 overflow-hidden"
                            key={item.id}
                          >
                            {item?.fileUrl?.endsWith('.pdf') ? (
                              <a
                                download={item?.fileUrl}
                                onClick={() => window.open(item?.fileUrl)}
                                className={`${styles.anchor_tag_style}  d-flex align-items-center cursor_pointer  justify-content-center`}
                              >
                                <PDFIcon />
                              </a>
                            ) : (
                              <img
                                className={`${styles.img_tag} cursor_pointer`}
                                onClick={() => window.open(item?.fileUrl)}
                                src={item.fileUrl}
                              />
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <div className="col-12 pt-4">
                    <Text className={styles.desc_heading}>
                      {t('fields.description')}
                    </Text>
                  </div>
                  <div className="row pt-2">
                    <div className="col-12">
                      <Text className={styles.desc_font}>
                        {proposalData?.description}
                      </Text>
                    </div>
                  </div>
                  <div className="col-12 pt-4">
                    <Text className={styles.desc_heading}>
                      {t('fields.compliance')}
                    </Text>
                  </div>
                  <div className="col-12 pt-4 d-flex">
                    {comp.map((compliance: any) => (
                      <div key={compliance?.key} className="col-3">
                        <Checkbox
                          className="me-3"
                          checked={compliance?.checked}
                          disabled
                        />
                        <Text className={styles.label_font}>
                          {compliance?.key}
                        </Text>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3">
                    <hr />
                  </div>
                  <div className="col-12 pt-4">
                    <Text className={styles.desc_heading}>
                      {t('fields.details')}
                    </Text>
                    <Table
                      style={{ cursor: 'pointer' }}
                      className="mt-4"
                      pagination={false}
                      columns={columns}
                      dataSource={proposalData?.proposalProduct}
                      onRow={(record, rowIndex) => ({
                        onClick: () => handleRowClick(record, rowIndex),
                      })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Spin>
      </>
    </>
  );
};
