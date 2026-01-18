import { Checkbox, DatePicker, Form, Select, Spin, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { City, State } from 'country-state-city';
import dayjs from 'dayjs';
import { useState } from 'react';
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
import { filterOption } from 'src/constants/constants';
import { COMPLIENCES, PRODUCTTYPE } from 'src/constants/status-types';
import { getLoginData } from 'src/store/selectors/features/login';
import { getProposalLoading } from 'src/store/selectors/features/proposal';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;

export const AddNewProposal = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [bulk, setBulk] = useState(false);
  const [form] = useForm();
  const [type, setType] = useState(PRODUCTTYPE.NEW);
  const user: any = useSelector(getLoginData);
  const isLoading = useSelector(getProposalLoading);
  const [getCompareProducts, setGetCompareProducts] = useState<any>([]);
  const [attachments, setAttachments] = useState([]);
  const location = useLocation();
  const [products, setProducts] = useState<any>([]);
  const [buyerOrg, setbuyerOrg] = useState<any>();
  const dispatch = useDispatch();
  const [countries] = useState([
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
  ]);
  const [locationState, setLocationState] = useState([
    {
      city_0: '',
      state_0: '',
      country_0: '',
      states: [],
      cities: [],
      countries: [],
      noCity: false,
    },
  ]);

  const Initialcompliances = [
    { value: t('proposal.fdaCompliance'), key: COMPLIENCES.FDACOMPLIANCE },
    { value: t('proposal.9001Certified'), key: COMPLIENCES.CERTIFIED9008 },
    { value: t('proposal.isoCertified'), key: COMPLIENCES.ISOCERTIFICATION },
    { value: t('proposal.fdaClearance'), key: COMPLIENCES.FDACLEARANCE },
  ];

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
        return true;
      } else {
        return false;
      }
    });
    if (!checkStock.some((i: boolean) => i)) {
      DisplayNotification({ message: t('message.stockError'), type: 'error' });
      return;
    }
    const { city_0, state_0, country_0 } = locationState[0];
    const data: {
      isBulk: boolean;
      type: PRODUCTTYPE;
      description: any;
      name: any;
      compliance: any;
      organizations: any;
      expiryDate: any;
      attachments: string[];
      products: any;
      proposalLocation?: { country: string; city: string; state: string };
    } = {
      isBulk: bulk,
      type: type,
      description: values.longDesc,
      name: values.proposalName,
      compliance: values.compliances,
      organizations: buyerOrg.map((i: { id: string }) => i?.id),
      expiryDate: values.expiryDate,
      attachments: attachments?.map((i: { fileUrl: string }) => i?.fileUrl),
      products: products.map(
        (i: { id: string; price: number; stock: number }) => ({
          productId: i?.id,
          price: i?.price?.toString(),
          quantity: i?.stock,
        })
      ),
    };

    if (
      locationState[0]?.country_0?.length > 0 &&
      locationState[0]?.state_0?.length > 0
    ) {
      data['proposalLocation'] = {
        country: country_0,
        city: city_0 || state_0,
        state: state_0,
      };
    }

    dispatch(
      RequestAppAction.postProposalData({
        data: data,
        id: user?.id,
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

  const handleCountryChange = (selected: any, index: number) => {
    form.setFieldValue(`state_${index}`, '');
    form.setFieldValue(`city_${index}`, '');
    const countryStates = State.getStatesOfCountry(
      selected.value || selected
    ).map((state) => ({
      value: state.isoCode,
      label: state.name,
    }));

    setTimeout(() => {
      setLocationState((prevData: any) =>
        prevData.map((item: any, i: number) =>
          i === index
            ? {
              ...item,
              [`country_${index}`]: selected?.label,
              states: countryStates,
            }
            : item
        )
      );
    }, 200);
  };

  const handleCityChange = (selected: any, index: number) => {
    setTimeout(() => {
      setLocationState((prevData: any) =>
        prevData.map((item: any, i: number) =>
          i === index ? { ...item, [`city_${index}`]: selected } : item
        )
      );
    }, 200);
  };

  const handleStateChange = (
    value: any,
    selectedCountry: string,
    index: number
  ) => {
    form.setFieldValue(`city_${index}`, '');
    const statesCities = City.getCitiesOfState(
      selectedCountry === 'Canada' ? 'CA' : 'US',
      value.value || value
    ).map((state) => ({
      value: state.name,
      label: state.name,
    }));

    setTimeout(() => {
      setLocationState((prevData: any) =>
        prevData.map((item: any, i: number) =>
          i === index
            ? {
              ...item,
              [`state_${index}`]: value?.label,
              cities: statesCities,
              [`city_${index}`]: undefined,
              noCity: statesCities?.length < 1,
            }
            : item
        )
      );
    }, 200);
  };

  return (
    <>
      <>
        <Spin spinning={isLoading}>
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
                      {t('proposal.newProposal')}
                    </Text>
                  </div>
                </div>
              </div>
              <div
                style={{
                  overflowY: 'auto',
                  paddingBottom: '7rem',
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
                      {!location?.state?.productData?.subCategory?.id &&
                        locationState.map((item: any, index: number) => (
                          <div className="row  px-4 d-flex justify-content-start align-items-center">
                            <div className="col-4">
                              <Form.Item
                                name={`country_${index}`}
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
                                  value={countries.find(
                                    (c) => c.value === item[`country_${index}`]
                                  )}
                                  onSelect={(_, selected) =>
                                    handleCountryChange(selected, index)
                                  }
                                  placeholder={t('fields.allLocationPlaceholder')}
                                  options={countries}
                                  showSearch
                                  filterOption={filterOption}
                                />
                              </Form.Item>
                            </div>
                            <div className="col-3">
                              <Form.Item
                                name={`state_${index}`}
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
                                  value={item?.states?.find(
                                    (s: string) => s === item[`state_${index}`]
                                  )}
                                  onChange={(_, option: any) =>
                                    handleStateChange(
                                      option,
                                      item[`country_${index}`],
                                      index
                                    )
                                  }
                                  aria-autocomplete="none"
                                  placeholder={t('fields.allLocationPlaceholder')}
                                  options={item?.states ?? []}
                                  showSearch
                                  filterOption={filterOption}
                                  disabled={
                                    item[`country_${index}`]?.length < 1
                                  }
                                />
                              </Form.Item>
                            </div>
                            {!item?.noCity && (
                              <div className="col-lg-3">
                                <Form.Item
                                  labelCol={{ span: 24 }}
                                  name={`city_${index}`}
                                  aria-autocomplete="none"
                                  className={styles.form_field}
                                  label={
                                    <div
                                      className={styles.remove_margin_bottom}
                                    >
                                      <Text className={styles.form_title}>
                                        {t('fields.city')}
                                      </Text>
                                    </div>
                                  }
                                >
                                  <Select
                                    showSearch
                                    value={item?.cities?.find(
                                      (c: string) => c === item[`city_${index}`]
                                    )}
                                    onChange={(selected) =>
                                      handleCityChange(
                                        selected.value || selected,
                                        index
                                      )
                                    }
                                    filterOption={filterOption}
                                    placeholder={t('fields.allLocationPlaceholder')}
                                    options={item?.cities ?? []}
                                    disabled={
                                      item[`state_${index}`]?.length < 1
                                    }
                                  />
                                </Form.Item>
                              </div>
                            )}
                            <div className="col-1 mt-3">
                              <Button
                                btnClass="white_btn"
                                buttonType="button"
                                disabled={
                                  form.getFieldValue('country_0') ? false : true
                                }
                                onBtnClick={() => {
                                  form.setFieldValue('country_0', null);
                                  form.setFieldValue('state_0', null);
                                  form.setFieldValue('city_0', null);
                                  setLocationState([
                                    {
                                      city_0: '',
                                      state_0: '',
                                      country_0: '',
                                      states: [],
                                      cities: [],
                                      countries: [],
                                      noCity: false,
                                    },
                                  ]);
                                }}
                                title="Clear"
                              />
                            </div>
                          </div>
                        ))}

                      <ProposalType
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
                        locationState={locationState}
                        subCategoryId={
                          location?.state?.productData?.subCategory?.id
                        }
                        placeholder="Facility"
                        form={form}
                        rules={[
                          {
                            required: true,
                            message: t('fields.facilityError'),
                          },
                        ]}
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
                          <DatePicker
                            disabledDate={(curr) =>
                              curr.isBefore(dayjs().startOf('date'))
                            }
                            style={{ width: '100%' }}
                          />
                        </Form.Item>
                      </div>
                      <ProductImage
                        attachments={attachments}
                        proposal={true}
                        label={t('proposal.proposalAttachments')}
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
                          <Checkbox.Group className="d-flex justify-content-between">
                            {Initialcompliances.map((compliance, index) => (
                              <div key={index}>
                                <Checkbox
                                  value={compliance.key}
                                  className="me-2"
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
                          name="searchProduct"
                          initialValueProps={
                            location?.state?.productData
                              ? [location?.state?.productData]
                              : null
                          }
                          getProduct={(e, values) => {
                            setProducts(e);
                            setGetCompareProducts(values);
                          }}
                          rules={[
                            {
                              required: location?.state?.productData
                                ? false
                                : true,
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
