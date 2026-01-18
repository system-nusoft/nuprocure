import { Checkbox, DatePicker, Form, Select, Spin, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import LeftArrow from 'src/assets/svg/Left.svg';
import Button from 'src/components/button';
import { FacilitySearchCheckBox } from 'src/components/facilityCheckBoxSearch/index';
import { DisplayNotification } from 'src/components/notification/notification';
import { ProductImage } from 'src/components/product-image';
import { ProductDetailDesc } from 'src/components/productDetails';
import { ProposalBasicInformation } from 'src/components/proposal-basic-info';
import { ProposalType } from 'src/components/proposal-type';
import { SelectCheckBoxSerach } from 'src/components/select-checkBox-search';
import { ROUTES } from 'src/components/side-bar/types';
import { PRODUCTCONDITION } from 'src/constants/roles';
import { COMPLIENCES, PRODUCTTYPE, STATUS } from 'src/constants/status-types';
import { getLoginData } from 'src/store/selectors/features/login';
import { getProposalLoading } from 'src/store/selectors/features/proposal';
import {
  viewProposalData,
  viewProposalsLoading,
} from 'src/store/selectors/features/viewProposal';
import RequestAppAction from 'src/store/slices/appActions';
import { clearProposalData } from 'src/store/slices/features/viewProposal';
import styles from './styles.module.scss';

const { Text } = Typography;

export const EditProposal = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [bulk, setBulk] = useState(false);
  const [form] = useForm();
  const [type, setType] = useState(PRODUCTTYPE.NEW);
  const isLoading = useSelector(getProposalLoading);
  const [getCompareProducts, setGetCompareProducts] = useState<any>([]);
  const location = useLocation();
  const [products, setProducts] = useState<any>([]);
  const [buyerOrg, setbuyerOrg] = useState<any>();
  const initialValue: any = useSelector(viewProposalData);
  const isFetching = useSelector(viewProposalsLoading);
  const user = useSelector(getLoginData);
  const [attachments, setAttachments] = useState([]);
  const dispatch = useDispatch();

  const Initialcompliances = [
    { value: t('proposal.fdaCompliance'), key: COMPLIENCES.FDACOMPLIANCE },
    { value: t('proposal.9001Certified'), key: COMPLIENCES.CERTIFIED9008 },
    { value: t('proposal.isoCertified'), key: COMPLIENCES.ISOCERTIFICATION },
    { value: t('proposal.fdaClearance'), key: COMPLIENCES.FDACLEARANCE },
  ];

  useEffect(() => {
    dispatch(
      RequestAppAction.viewProposal({
        id: location?.state?.data?.id,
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
    };
  }, []);

  const onFinish = (values: any) => {
    if (products?.length < 1) {
      form.setFields([
        {
          name: 'searchProduct',
          errors: [t('fields.productError')],
        },
      ]);
      return;
    } else {
      form.setFields([
        {
          name: 'searchProduct',
          errors: undefined,
        },
      ]);
    }

    const checkStock = getCompareProducts?.map((i: any) => {
      if (
        products?.some((it: any) => it?.id === i?.id && it?.stock <= i?.stock)
      ) {
        return PRODUCTCONDITION.LESS;
      } else {
        return PRODUCTCONDITION.GREATER;
      }
    });

    if (
      checkStock.some((i: PRODUCTCONDITION) => i === PRODUCTCONDITION.GREATER)
    ) {
      DisplayNotification({ message: t('message.stockError'), type: 'error' });
      return;
    }

    const data = {
      isBulk: bulk,
      type: type,
      description: values.longDesc,
      name: values.proposalName,
      status: STATUS.ACTIVE,
      compliance: values.compliances,
      organizations: buyerOrg.map((i: { id: string }) => i?.id),
      expiryDate: values.expiryDate,
      attachments: attachments?.map((i: { fileUrl: string }) => i?.fileUrl),
      products: products?.map(
        (i: {
          id: string;
          price: number;
          stock: number;
          product: { id: string };
        }) => ({
          productId: i?.id,
          price: i?.price?.toString(),
          quantity: i?.stock,
        })
      ),
    };

    dispatch(
      RequestAppAction.putProposal({
        data: data,
        id: location?.state?.data?.id,
        cbSuccess: () => {
          DisplayNotification({
            message: t('message.success'),
            type: 'success',
          });
          navigate(ROUTES.PROPOSAL);
        },
        cbFailure: (e: string) => {
          DisplayNotification({ type: 'error', message: e });
        },
      })
    );
  };

  useEffect(() => {
    if (initialValue) {
      setAttachments(initialValue?.attachment);
      setbuyerOrg(initialValue?.organization);
      setGetCompareProducts(
        initialValue?.proposalProduct?.map((i: { product: any[] }) => ({
          ...i?.product,
        }))
      );

      setProducts(
        initialValue?.proposalProduct?.map(
          (i: {
            id: string;
            product: { name: string; id: string };
            price: number;
            quantity: number;
          }) => ({
            id: i?.product?.id,
            name: i?.product?.name,
            price: i?.price?.toString(),
            stock: i?.quantity,
          })
        )
      );
      setTimeout(() => {
        form.setFieldsValue({
          longDesc: initialValue?.description,
          expiryDate: dayjs(initialValue?.expiryDate),
          proposalName: initialValue?.name,
          compliances: initialValue?.compliance,
          facilityName: initialValue?.proposalOrganization[0]?.organization,
          searchProduct:
            initialValue?.proposalProduct[0]?.product?.name ?? null,
          state: initialValue?.proposalOrganization[0]?.location?.state,
          city: initialValue?.proposalOrganization[0]?.location?.city,
          country: initialValue?.proposalOrganization[0]?.location?.country,
        });
      }, 100);
    }
  }, [initialValue]);

  return (
    <>
      <>
        <Spin spinning={isLoading || isFetching}>
          <div className="mt-4 h-100">
            <div
              style={{ overflow: 'hidden', height: window.innerHeight - 190 }}
              className="bg-light rounded-2 "
            >
              <div className="p-3 m-2 g-2 d-flex justify-content-between">
                <div className="d-flex">
                  <div
                    className="d-flex align-items-center bg-background me-3 px-1 rounded cursor_pointer"
                    onClick={() => {
                      navigate(-1);
                    }}
                  >
                    <img className="p-1" src={LeftArrow} />
                  </div>
                  <div>
                    <Text className={styles.heading}>
                      {t('proposal.editProposal')}
                    </Text>
                  </div>
                </div>
              </div>
              <div
                style={{
                  overflowY: 'auto',
                  paddingBottom: '6rem',
                  height: window.innerHeight - 190,
                }}
              >
                <Form
                  requiredMark={false}
                  name="proposal"
                  form={form}
                  onFinish={onFinish}
                  scrollToFirstError
                >
                  <div className="col-6 mx-auto">
                    <div className="border pt-4 rounded">
                      <div className="row  px-4 d-flex justify-content-start align-items-center">
                        <div className="col-4">
                          <Form.Item
                            name={`country`}
                            labelCol={{ span: 24 }}
                            aria-autocomplete="none"
                            className={styles.form_field}
                            label={
                              <div className={styles.remove_margin_bottom}>
                                <Text className={styles.form_title}>
                                  {t('fields.country')}
                                </Text>
                              </div>
                            }
                          >
                            <Select
                              placeholder={t('fields.countryPlaceholder')}
                              showSearch
                              disabled
                            />
                          </Form.Item>
                        </div>
                        <div className="col-4">
                          <Form.Item
                            name={`state`}
                            labelCol={{ span: 24 }}
                            className={styles.form_field}
                            label={
                              <div className={styles.remove_margin_bottom}>
                                <Text className={styles.form_title}>
                                  {t('fields.state')}
                                </Text>
                              </div>
                            }
                          >
                            <Select
                              aria-autocomplete="none"
                              placeholder={t('fields.state')}
                              disabled
                            />
                          </Form.Item>
                        </div>
                        <div className="col-lg-4">
                          <Form.Item
                            labelCol={{ span: 24 }}
                            name={`city`}
                            aria-autocomplete="none"
                            className={styles.form_field}
                            label={
                              <div className={styles.remove_margin_bottom}>
                                <Text className={styles.form_title}>
                                  {t('fields.city')}
                                </Text>
                              </div>
                            }
                          >
                            <Select
                              showSearch
                              allowClear
                              placeholder={t('fields.city')}
                              disabled={true}
                            />
                          </Form.Item>
                        </div>
                      </div>
                      <ProposalType
                        initialValue={initialValue?.type}
                        setType={(e: PRODUCTTYPE) => {
                          setType(e);
                        }}
                        setBulk={(e: boolean) => {
                          setBulk(e);
                        }}
                      />
                      <FacilitySearchCheckBox
                        label={t('proposal.facilityName')}
                        name="facilityName"
                        placeholder="Facility"
                        locationState={[]}
                        disabled={true}
                        rules={[
                          {
                            required: true,
                            message: t('fields.facilityError'),
                          },
                        ]}
                        initialValue={initialValue?.proposalOrganization}
                        getBuyerOrganization={(e) => {
                          setbuyerOrg(e);
                        }}
                      />
                      <ProposalBasicInformation />
                      <div className="mx-4 p-3 pb-0 ">
                        <Form.Item
                          style={{ marginTop: -20 }}
                          name={'expiryDate'}
                          label={
                            <span className={styles.form_label}>
                              {t('fields.expiryDate')}
                            </span>
                          }
                          labelCol={{ span: 24 }}
                          rules={[
                            {
                              required: true,
                              message: t('fields.expiryDateError'),
                            },
                          ]}
                        >
                          <DatePicker style={{ width: '100%' }} />
                        </Form.Item>
                      </div>
                      <ProductImage
                        label={t('proposal.proposalAttachments')}
                        attachments={attachments}
                        proposal={true}
                        getAttachments={(val: any) => {
                          setAttachments(val);
                          form.setFields([
                            {
                              name: 'images',
                              errors: undefined,
                            },
                          ]);
                        }}
                      />
                      <ProductDetailDesc
                        heading={`${t('product.proposalDescription')}`}
                      />

                      <div className="col-auto pt-4 px-4 mx-2 d-flex">
                        <Form.Item
                          name="compliances"
                          labelCol={{ span: 24 }}
                          label={
                            <span className={styles.boldHeading}>
                              {t('fields.compliance')}
                            </span>
                          }
                          rules={[
                            {
                              required: true,
                              message: 'Please select at least one compliance',
                              type: 'array',
                            },
                          ]}
                        >
                          <Checkbox.Group className="d-flex">
                            {Initialcompliances?.map((compliance, index) => (
                              <div key={index}>
                                <Checkbox
                                  value={compliance.key}
                                  className="me-3"
                                />
                                <Text className={styles.form_label}>
                                  {compliance?.value}
                                </Text>
                              </div>
                            ))}
                          </Checkbox.Group>
                        </Form.Item>
                      </div>
                      <div className="pb-4">
                        <SelectCheckBoxSerach
                          form={form}
                          initialValue={initialValue?.proposalProduct}
                          initialValueCompareValue={initialValue?.proposalProduct?.map(
                            (i: { product: any }) => ({ ...i?.product })
                          )}
                          name="searchProduct"
                          getProduct={(e, values) => {
                            setProducts(e);
                            setGetCompareProducts(values);
                          }}
                          rules={[
                            {
                              required: true,
                              message: t('fields.productError'),
                            },
                          ]}
                          placeholder={t('proposal.searchProduct')}
                        />
                      </div>
                    </div>

                    <div className="d-flex justify-content-end mt-4">
                      <div className="mx-2">
                        <Button
                          btnClass="white_btn"
                          onBtnClick={() => {
                            navigate(ROUTES.PROPOSAL);
                          }}
                          title={t('buttons.cancel')}
                        />
                      </div>
                      <Button title={t('buttons.submit')} />
                    </div>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </Spin>
      </>
    </>
  );
};
