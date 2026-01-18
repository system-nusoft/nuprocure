import {
  Checkbox,
  DatePicker,
  Form,
  Modal,
  Select,
  SelectProps,
  Spin,
  Tag,
  Typography,
} from 'antd';
import { useForm } from 'antd/es/form/Form';
import { City, State } from 'country-state-city';
import dayjs from 'dayjs';
import {
  ChangeEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Add, Calendar, CloseCircle, Trash } from 'src/assets/svg';
import {
  filterOption,
  flattenLocationData,
  handleNumberFormat,
  locationObj,
  PASSWORDREGEX,
  PhoneNumberRegex,
} from 'src/constants/constants';
import { ROLES, SERVICECATEGORY } from 'src/constants/roles';
import {
  LEGAL_STRUCTURE,
  OWNER_GENDER,
  RACE,
} from 'src/constants/status-types';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import { getLoginData } from 'src/store/selectors/features/login';
import { getUploadPictureLoading } from 'src/store/selectors/features/uploadPicture';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import Button from '../button';
import { ChangePassword } from '../change-password';
import PhDropDown from '../dropdown';
import { InputForm } from '../input-form';
import { DisplayNotification } from '../notification/notification';
import styles from './user-profile.module.scss';

const { Text } = Typography;

type StateOption = { value: string; label: string };

const dateFormat = 'YYYY-MM-DD';

const sharedProps: SelectProps = {
  mode: 'multiple',
  style: { width: '100%' },
  maxTagCount: 'responsive',
};
type TagRender = SelectProps['tagRender'];

export const UserProfileTab = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [passwordView, setPasswordView] = useState(false);
  const { t } = useTranslation();
  const [form] = useForm();
  const dispatch = useDispatch();
  const userData: any = useSelector(getLoginData);
  const user: any = useSelector(getLoggedUserData);
  const loginData = useSelector(getLoginData);
  const initialData: any = useSelector(getLoggedUserData);
  const isLoading: any = useSelector(getUploadPictureLoading);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [initial, setInitial] = useState(true);
  const [countries] = useState([
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
  ]);
  const [service, setService] = useState<any>([]);
  const [values, setValues] = useState<any>([]);
  const [editImage, setEditImage] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const [locationState, setLocationState] = useState([
    {
      id: Math.random() * 1000,
      city: '',
      state: '',
      country: '',
      states: [],
      cities: [],
      countries: [],
    },
  ]);

  useLayoutEffect(() => {
    dispatch(RequestAppAction.fetchLoggedUser({ id: userData?.id }));
  }, []);

  const onCancelEdit = () => {
    setCanEdit(false);
    form.setFieldsValue({
      name: initialData?.name,
      phone: initialData?.organization?.contactPhone,
      mobile: initialData?.organization?.contactMobile,
      role: initialData?.role[0]?.name
        ? initialData?.role[0]?.name
        : ROLES.ADMIN,
      contactName: initialData?.organization?.contactName,
      country: initialData?.organization?.country,
      state: initialData?.organization?.state,
      city: initialData?.organization?.city,
      contactEmail: initialData?.organization?.contactEmail,
      dateOfEstablishment: initialData?.organization?.establishedDate
        ? dayjs(initialData?.organization?.establishedDate)
        : dayjs(new Date()),
      picture: initialData?.picture,
      designation: initialData?.organization?.contactTitle,
      taxIdentificationNumber: initialData?.organization?.einNumber,
      duns: initialData?.organization?.duns,
      corporateAddress: initialData?.organization?.contactAddress,
      primaryContactDetails: initialData?.organization?.address,
      service: initialData?.organization?.serviceCategory,
      legalCompanyStructure: initialData?.organization?.legalStructure,
      companyOwnership: initialData?.organization?.companyOwnership,
      ownerDetails: initialData?.organization?.ownerDetail,
      annualSales: initialData?.organization?.annualSales,
      email: initialData?.email,
      naicsCode: initialData?.organization?.naicsCode,
      ownerGender: initialData?.organization?.ownerGender,
      healthCareorRelevantExperience: initialData?.organization?.healthCare,
      diversityClassificationDetails: initialData?.organization?.sdi,
      ownerEthnicityClassification: initialData?.organization?.ownerEthnicity,
      cName: initialData?.organization?.name,
    });

    if (initialData?.location) {
      setLocationState(flattenLocationData(initialData?.location, form));
    }

    setValues(initialData?.organization?.sdi || []);
    setService(initialData?.organization?.serviceCategory || []);
  };

  useEffect(() => {
    if (initialData) {
      onCancelEdit();

      if (!imageUrl) {
        setImageUrl(initialData?.picture);
      }
    } else {
      form.resetFields();
    }
  }, [initialData]);

  const handleFileChange = (e: any) => {
    const formData = new FormData();
    const file = e.target.files[0];
    if (file) {
      formData.append('files', file, file.name);
      dispatch(
        RequestAppAction.uploadPicture({
          data: formData,
          cbSuccess: (url: any) => {
            setImageUrl(url?.data[0]);
            dispatch(
              RequestAppAction.fetchLoggedUser({
                id: userData?.id,
                cbSuccess: () => {
                  form.submit();
                },
              })
            );
          },
        })
      );
    }
  };

  const onFinish = (value: any) => {
    if (passwordView) {
      const params = {
        newPassword: value?.newPassword,
        currentPassword: value?.currentPassword,
        email: loginData?.email,
      };

      dispatch(
        RequestAppAction.postChangePassword({
          data: params,
          cbSuccess: () => {
            DisplayNotification({
              type: 'success',
              message: t('notification.passwordChangedSuccess'),
            });
            setPasswordView(false);
          },
          cbFailure: (message: string) => {
            DisplayNotification({
              type: 'error',
              message: message,
            });
          },
        })
      );
    } else {
      const query: {
        name: string;
        picture?: string | null;
        email: string;
        organization?: {};
      } = {
        name: value?.name,
        email: value?.contactEmail,
      };

      if (imageUrl) {
        query['picture'] = imageUrl;
      }

      if (userData?.type === ROLES.SUPPLIER) {
        query['organization'] = {
          designation: value?.designation,
          healthCare: value?.healthCareorRelevantExperience,
          ownerGender: value?.ownerGender,
          ownerEthnicity: value?.ownerEthnicityClassification,
          ownerDetail: value?.ownerDetails,
          naicsCode: value?.naicsCode,
          annualSales: value?.annualSales,
          companyOwnership: value?.companyOwnership,
          legalStructure: value?.legalCompanyStructure,
          duns: value?.duns,
          location: { countries: locationObj(locationState) },
          einNumber: value?.taxIdentificationNumber,
          serviceCategory: service,
          sdi: values,
          contactAddress: value?.corporateAddress,
          contactEmail: value?.contactEmail,
          contactMobile: value?.mobile,
          contactPhone: value?.phone,
          contactTitle: value?.designation,
          contactName: value?.contactName,
          establishedDate: value?.dateOfEstablishment,
          address: value?.primaryContactDetails,
          name: value?.cName,
        };
      }

      if (userData?.type === ROLES.BUYER) {
        query['organization'] = {
          contactName: value?.contactName,
          contactMobile: value?.mobile,
          name: value?.cName,
          contactEmail: value?.contactEmail,
          contactPhone: value?.phone,
          contactTitle: value?.designation,
          location: { countries: locationObj(locationState) },
          serviceCategory: service,
          establishedDate: value?.dateOfEstablishment,
        };
      }
      dispatch(
        RequestAppAction.updateUserAccount({
          data: query,
          id: userData?.id,
          cbSuccess: () => {
            if (userData) {
              dispatch(
                RequestAppAction.fetchLoggedUser({
                  id: userData?.id,
                })
              );
            }
            DisplayNotification({
              type: 'success',
              message: t('notification.userDetailsUpdated'),
            });
          },
          cbFailure: (message: string) => {
            DisplayNotification({
              type: 'error',
              message: message,
            });
          },
        })
      );
    }
  };

  const comparePasswords = () => {
    const debounceTimeout = setTimeout(() => {
      const val = form.getFieldValue('newPassword');
      const confirmPass = form.getFieldValue('confirmPassword');

      if (!PASSWORDREGEX.test(val) && val?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: [t('message.passwordRegexError')],
          },
        ]);
      } else {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: undefined,
          },
        ]);
      }

      if (val !== confirmPass && confirmPass?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: [t('message.passwordDoNotMatch')],
          },
        ]);
      }

      if (val === confirmPass && confirmPass?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: undefined,
          },
        ]);
      }
    }, 500);

    return () => {
      clearTimeout(debounceTimeout);
    };
  };

  const tagRender: TagRender = (props) => {
    const { label, value, closable } = props;

    return (
      <Tag
        color={Colors.grey}
        closable={closable}
        onClose={() => {
          setService(service.filter((i: string) => i !== value));
        }}
        closeIcon={<CloseCircle />}
        style={{ marginInlineEnd: 4, color: Colors.black, fontWeight: '300' }}
      >
        {`${label}`?.split(' ')[0]}
      </Tag>
    );
  };

  const tagRenderDiversity: TagRender = (props) => {
    const { label, value, closable } = props;
    return (
      <Tag
        color={Colors.grey}
        closable={closable}
        onClose={() => {
          setValues(values.filter((i: string) => i !== value));
        }}
        closeIcon={<CloseCircle />}
        style={{ marginInlineEnd: 4, color: Colors.black, fontWeight: '300' }}
      >
        {`${label}`?.split(' ')[0]}
      </Tag>
    );
  };

  const arr = Object.values(LEGAL_STRUCTURE).map((i) => ({
    label: i,
    value: i,
  }));
  const race = Object.values(RACE).map((i) => ({
    label: i,
    value: i,
  }));

  const gender = Object.values(OWNER_GENDER).map((i) => ({
    label: i,
    value: i,
  }));

  const optionsGender = [
    {
      name: 'African American',
      id: 1,
    },
    {
      name: 'Native American',
      id: 2,
    },
    {
      name: 'Hispanic American',
      id: 3,
    },
    {
      name: 'Asia Pacific American',
      id: 4,
    },
    {
      name: 'Unknown Minority',
      id: 5,
    },
    {
      name: 'Women Owned',
      id: 6,
    },

    {
      name: 'LGBTQ',
      id: 7,
    },

    {
      name: 'Disabled Veteran',
      id: 8,
    },
  ];

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.replace(/[^0-9]/g, ''); // Remove all non-numeric characters
    let formattedValue = '';

    if (inputValue.length <= 9) {
      for (let i = 0; i < inputValue.length; i++) {
        if (i > 0 && i % 3 === 0) {
          formattedValue += '-';
        }
        formattedValue += inputValue[i];
      }
    } else {
      formattedValue = inputValue.slice(0, 9).replace(/(\d{3})(?=\d)/g, '$1-');
    }

    e.target.value = formattedValue;
  };

  const handleCountryChange = (selected: any, index: number, id: number) => {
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
        prevData.map((item: any) =>
          item.id === id
            ? {
              ...item,
              [`country`]: selected?.label,
              city: '',
              state: '',
              states: countryStates,
            }
            : item
        )
      );
    }, 200);
  };

  const handleCityChange = (selected: any, id: number) => {
    setTimeout(() => {
      setLocationState((prevData: any) =>
        prevData.map((item: any) =>
          item?.id === id ? { ...item, [`city`]: selected } : item
        )
      );
    }, 200);
  };

  const handleStateChange = (
    value: any,
    selectedCountry: string,
    index: number,
    id: number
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
        prevData.map((item: any) =>
          item?.id === id
            ? {
              ...item,
              [`state`]: value?.label,
              cities: statesCities,
              [`city`]: undefined,
              noCity: statesCities?.length < 1,
            }
            : item
        )
      );
    }, 200);
  };

  const disabledLocationField = (condition: boolean) => {
    if (user?.createdBy) {
      return true;
    } else {
      if (canEdit && condition) {
        return false;
      }
    }

    return true;
  };

  return (
    <div className={`p-2 d-grid border border-1 rounded-2 ${styles.box}`}>
      <Form
        onFinish={onFinish}
        scrollToFirstError
        form={form}
        requiredMark={false}
      >
        <div className="d-flex  justify-content-between">
          <Text className={styles.tabs_heading}>
            {t('adminAccount.userProfile')}
          </Text>
          <div className="col-auto me-3">
            {canEdit ? (
              <div className="row">
                <div className="col-auto">
                  <Button
                    buttonType="button"
                    onBtnClick={() => {
                      onCancelEdit();
                    }}
                    title={t('buttons.cancel')}
                    btnClass="outlined_btn"
                  />
                </div>
                <div className="col-auto">
                  <Button
                    buttonType="submit"
                    title={t('buttons.update')}
                    btnClass="filled_btn"
                  />
                </div>
              </div>
            ) : (
              <Button
                buttonType="button"
                onBtnClick={() => {
                  setCanEdit(true);
                }}
                title={t('buttons.edit')}
                btnClass="outlined_btn"
              />
            )}
          </div>
        </div>

        <div className="row d-flex justify-content-around">
          <div className="mt-2  d-flex flex-column gap-2 col-10">
            <div className="d-flex">
              <Text className={styles.field_heading}>
                {t('onboarding.companyInformation')}
              </Text>
            </div>
            <div className="row">
              <div className="col-auto">
                <InputForm
                  name="name"
                  className={styles.form_field}
                  label={t('fields.name')}
                  disabled={!canEdit}
                  rules={[{ required: true, message: t('fields.nameError') }]}
                />
              </div>
              <div className="col-auto">
                <InputForm
                  name="email"
                  customLabel={
                    <div
                      style={{
                        marginBottom: -10,
                      }}
                    >
                      <Text className={styles.form_label}>
                        {t('fields.email')}
                      </Text>
                    </div>
                  }
                  colon={false}
                  disabled={true}
                  rules={[
                    { required: true, message: t('fields.emailError') },
                    {
                      type: 'email',
                      message: t('fields.validEmail'),
                    },
                  ]}
                />
              </div>
              <div className="col-auto">
                <Form.Item
                  name="role"
                  className={styles.form_field}
                  labelCol={{ span: 24 }}
                  label={
                    <div className={styles.label_div}>
                      <Text className={styles.form_label}>
                        {t('fields.yourRole')}
                      </Text>
                    </div>
                  }
                >
                  <PhDropDown
                    disabled={true}
                    value="test"
                    options={[{ value: '1', label: '1' }]}
                  />
                </Form.Item>
              </div>
            </div>

            {userData?.type === ROLES.BUYER ? (
              <>
                <div className="row">
                  <div className="mb-1 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.companyDetails')}
                    </Text>
                  </div>
                  <div className="col-auto">
                    <InputForm
                      className={styles.form_field}
                      name="cName"
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.nameError') },
                      ]}
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.name')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      style={{ width: '18rem' }}
                      name="service"
                      labelCol={{ span: 24 }}
                      label={
                        <span style={{ marginBottom: '-0.5rem' }}>
                          <Text className={styles.form_label}>
                            {t('fields.service')}
                          </Text>
                        </span>
                      }
                      rules={[
                        {
                          required: true,
                          message: t('fields.serviceError'),
                        },
                      ]}
                    >
                      <Select
                        showSearch
                        disabled={!canEdit}
                        allowClear
                        tagRender={tagRender}
                        onClear={() => {
                          setService([]);
                        }}
                        value={service}
                        onChange={(value) => {
                          setService(value);
                        }}
                        {...sharedProps}
                        filterOption={filterOption}
                        optionRender={(menu) => (
                          <div
                            style={{ position: 'absolute', zIndex: 1 }}
                            className="row"
                          >
                            <div className="col-auto d-flex">
                              <Checkbox
                                checked={
                                  service?.length > 0 &&
                                  service?.includes(menu?.label)
                                }
                              />
                              <div
                                className={`col-auto mx-2 ${styles.drop_down_text}`}
                              >
                                {menu?.label}
                              </div>
                            </div>
                          </div>
                        )}
                        options={Object.values(SERVICECATEGORY).map(
                          (item: string) => ({
                            label: item,
                            value: item,
                          })
                        )}
                      />
                    </Form.Item>
                  </div>
                  <div className="col-auto">
                    <Form.Item
                      name={'dateOfEstablishment'}
                      labelCol={{ span: 24 }}
                      className={styles.form_field}
                      getValueProps={(i) => ({
                        value: i === undefined ? undefined : dayjs(i),
                      })}
                      label={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.dateOfEstablish')}
                          </Text>
                        </div>
                      }
                    >
                      <DatePicker
                        suffixIcon={<Calendar />}
                        disabled={!canEdit}
                        disabledDate={(curr) => curr.isAfter(dayjs())}
                        format={dateFormat}
                        defaultValue={
                          dayjs(initialData?.organization?.establishedDate) ||
                          dayjs(new Date())
                        }
                        allowClear={false}
                      />
                    </Form.Item>
                  </div>
                </div>
                <div className="row">
                  <div className="mb-1 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.authorizedContactDetails')}
                    </Text>
                  </div>
                  <div className="col-auto">
                    <InputForm
                      className={styles.form_field}
                      name="contactName"
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.nameError') },
                      ]}
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.name')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      disabled={!canEdit}
                      name="designation"
                      className={styles.form_field}
                      rules={[
                        {
                          required: true,
                          message: t('fields.designationError'),
                        },
                      ]}
                      label={t('fields.designation')}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      name="contactEmail"
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.email')}
                          </Text>
                        </div>
                      }
                      colon={false}
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.emailError') },
                        {
                          type: 'email',
                          message: t('fields.validEmail'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      disabled={!canEdit}
                      name="phone"
                      className={styles.form_field}
                      label={t('fields.phone')}
                      rules={[
                        { required: true, message: t('fields.mobileError') },
                        {
                          message: t('fields.validMobile'),
                          pattern: PhoneNumberRegex,
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      disabled={!canEdit}
                      name="mobile"
                      className={styles.form_field}
                      label={t('fields.mobile')}
                      rules={[
                        { required: true, message: t('fields.mobileError') },
                        {
                          message: t('fields.validMobile'),
                          pattern: PhoneNumberRegex,
                        },
                      ]}
                      colon={false}
                    />
                  </div>
                </div>
              </>
            ) : userData?.type === ROLES.SUPPLIER ? (
              <>
                <div className="row">
                  <div className="mb-1 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.companyDetails')}
                    </Text>
                  </div>
                  <div className="col-auto">
                    <InputForm
                      className={styles.form_field}
                      name="cName"
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.nameError') },
                      ]}
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.name')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>

                  <div className="col-auto">
                    <Form.Item
                      name={'dateOfEstablishment'}
                      labelCol={{ span: 24 }}
                      className={styles.form_field}
                      getValueProps={(i) => ({
                        value: i === undefined ? undefined : dayjs(i),
                      })}
                      label={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.dateOfEstablish')}
                          </Text>
                        </div>
                      }
                    >
                      <DatePicker
                        suffixIcon={<Calendar />}
                        disabledDate={(curr) => curr.isAfter(dayjs())}
                        format={dateFormat}
                        defaultValue={
                          dayjs(initialData?.organization?.establishedDate) ||
                          new Date()
                        }
                        allowClear={false}
                        disabled={!canEdit}
                      />
                    </Form.Item>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-auto">
                    <InputForm
                      name="taxIdentificationNumber"
                      disabled={!canEdit}
                      className={styles.form_field}
                      onInput={handleInput}
                      style={{ width: '18rem' }}
                      label={
                        <div>
                          <Text className={styles.form_label}>
                            {t('fields.taxIdentificationNumber')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      name="duns"
                      style={{ width: '18rem' }}
                      className={styles.form_field}
                      onlyNumbers
                      onInput={handleNumberFormat}
                      maxLength={9}
                      disabled={!canEdit}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.duns')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      name="corporateAddress"
                      style={{ width: '18rem' }}
                      className={styles.form_field}
                      disabled={!canEdit}
                      label={
                        <div>
                          <Text className={styles.form_label}>
                            {t('fields.corporateAddress')}
                          </Text>
                        </div>
                      }
                      colon={false}
                      rules={[
                        {
                          required: true,
                          message: t('fields.corporateAddressError'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18rem' }}
                      name="primaryContactDetails"
                      disabled={!canEdit}
                      label={
                        <span className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.primaryContactDetails')}
                          </Text>
                        </span>
                      }
                      colon={false}
                      rules={[
                        {
                          required: true,
                          message: t('fields.primaryContactDetailsError'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      style={{ width: '18rem' }}
                      name="service"
                      labelCol={{ span: 24 }}
                      label={
                        <span style={{ marginBottom: '-0.5rem' }}>
                          <Text className={styles.form_label}>
                            {t('fields.service')}
                          </Text>
                        </span>
                      }
                      rules={[
                        {
                          required: true,
                          message: t('fields.serviceError'),
                        },
                      ]}
                    >
                      <Select
                        showSearch
                        disabled={!canEdit}
                        allowClear
                        tagRender={tagRender}
                        onClear={() => {
                          setService([]);
                        }}
                        value={service}
                        onChange={(value) => {
                          setService(value);
                        }}
                        {...sharedProps}
                        filterOption={filterOption}
                        optionRender={(menu) => (
                          <div
                            style={{ position: 'absolute', zIndex: 1 }}
                            className="row"
                          >
                            <div className="col-auto d-flex">
                              <Checkbox
                                checked={
                                  service?.length > 0 &&
                                  service?.includes(menu?.label)
                                }
                              />
                              <div
                                className={`col-auto mx-2 ${styles.drop_down_text}`}
                              >
                                {menu?.label}
                              </div>
                            </div>
                          </div>
                        )}
                        options={Object.values(SERVICECATEGORY).map(
                          (item: string) => ({
                            label: item,
                            value: item,
                          })
                        )}
                      />
                    </Form.Item>
                  </div>
                </div>
                <div className="row">
                  <div className="mb-1 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.contactInformation')}
                    </Text>
                  </div>
                  <div className="col-auto">
                    <InputForm
                      className={styles.form_field}
                      name="contactName"
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.contactName')}
                          </Text>
                        </div>
                      }
                      colon={false}
                      disabled={!canEdit}
                      rules={[
                        {
                          required: true,
                          message: t('fields.contactNameError'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      className={styles.form_field}
                      name="contactEmail"
                      customLabel={
                        <div
                          style={{
                            marginBottom: -10,
                          }}
                        >
                          <Text className={styles.form_label}>
                            {t('fields.contactEmail')}
                          </Text>
                        </div>
                      }
                      colon={false}
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.emailError') },
                        {
                          type: 'email',
                          message: t('fields.validEmail'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      name="phone"
                      className={styles.form_field}
                      label={t('fields.phone')}
                      mobileNumber
                      disabled={!canEdit}
                      rules={[
                        { required: true, message: t('fields.mobileError') },
                        {
                          message: t('fields.validMobile'),
                          pattern: PhoneNumberRegex,
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      disabled={!canEdit}
                      mobileNumber
                      name="mobile"
                      className={styles.form_field}
                      label={t('fields.mobile')}
                      colon={false}
                      rules={[
                        { required: true, message: t('fields.mobileError') },
                        {
                          message: t('fields.validMobile'),
                          pattern: PhoneNumberRegex,
                        },
                      ]}
                    />
                  </div>
                  <div className="col-auto">
                    <InputForm
                      disabled={!canEdit}
                      name="designation"
                      className={styles.form_field}
                      label={t('fields.designation')}
                      rules={[
                        {
                          required: true,
                          message: t('fields.designationError'),
                        },
                      ]}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      style={{ width: '18.563rem', marginTop: '0.1rem' }}
                      name="legalCompanyStructure"
                      colon={false}
                      className={styles.form_field}
                      labelCol={{ span: 24 }}
                      label={
                        <div style={{ marginBottom: '-0.5rem' }}>
                          <Text className={styles.form_label}>
                            {t('fields.legalCompanyStructure')}
                          </Text>
                        </div>
                      }
                    >
                      <Select
                        filterOption={filterOption}
                        showSearch
                        disabled={!canEdit}
                        allowClear
                        onClear={() => {
                          form.setFieldValue('legalCompanyStructure', null);
                        }}
                        options={arr}
                      />
                    </Form.Item>
                  </div>

                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18.563rem' }}
                      disabled={!canEdit}
                      name="companyOwnership"
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.companyOwnership')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>

                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18.563rem' }}
                      name="ownerDetails"
                      className={styles.remove_margin_top}
                      disabled={!canEdit}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.ownerDetails')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18.563rem' }}
                      name="annualSales"
                      className={styles.remove_margin_top}
                      disabled={!canEdit}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.annualSales')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18.563rem' }}
                      name="naicsCode"
                      className={styles.remove_margin_top}
                      disabled={!canEdit}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.naicsCode')}
                          </Text>
                        </div>
                      }
                      colon={true}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="mb-1 mt-3 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.diversity')}
                    </Text>
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      labelCol={{ span: 24 }}
                      style={{ width: '18.563rem' }}
                      name="ownerGender"
                      colon={false}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.ownerGender')}
                          </Text>
                        </div>
                      }
                    >
                      <Select
                        filterOption={filterOption}
                        showSearch
                        disabled={!canEdit}
                        allowClear
                        onClear={() => {
                          form.setFieldValue('ownerGender', null);
                        }}
                        options={gender}
                      />
                    </Form.Item>
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      style={{ width: '21.563rem' }}
                      name="diversityClassificationDetails"
                      labelCol={{ span: 24 }}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.diversityClassificationDetails')}
                          </Text>
                        </div>
                      }
                    >
                      <Select
                        allowClear
                        showSearch
                        disabled={!canEdit}
                        mode="multiple"
                        maxTagCount="responsive"
                        onClear={() => {
                          setValues([]);
                        }}
                        tagRender={tagRenderDiversity}
                        value={values}
                        onChange={(value) => setValues(value)}
                        filterOption={filterOption}
                        optionRender={(menu: any) => (
                          <div className="row">
                            <div className="col-auto d-flex">
                              <Checkbox
                                checked={
                                  values?.length + 1234123561 > 0 &&
                                  values.includes(menu?.value)
                                }
                              />
                              <div
                                className={`col-auto mx-2 ${styles.drop_down_text}`}
                              >
                                {menu?.label}
                              </div>
                            </div>
                          </div>
                        )}
                        options={optionsGender.map(
                          (item: { name: string }) => ({
                            label: item.name,
                            value: item.name,
                          })
                        )}
                      />
                    </Form.Item>
                  </div>
                  <div className="col-lg-auto">
                    <Form.Item
                      style={{ width: '18.563rem' }}
                      name="ownerEthnicityClassification"
                      colon={false}
                      labelCol={{ span: 24 }}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.ownerEthnicityClassification')}
                          </Text>
                        </div>
                      }
                    >
                      <Select
                        filterOption={filterOption}
                        showSearch
                        allowClear
                        disabled={!canEdit}
                        onClear={() => {
                          form.setFieldValue(
                            'ownerEthnicityClassification',
                            null
                          );
                        }}
                        options={race}
                      />
                    </Form.Item>
                  </div>
                </div>
                <div className="row">
                  <div className="mb-1 mt-3 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.bussinessExperiance')}
                    </Text>
                  </div>
                  <div className="col-lg-auto">
                    <InputForm
                      style={{ width: '18.563rem' }}
                      disabled={!canEdit}
                      name="healthCareorRelevantExperience"
                      className={styles.remove_margin_top}
                      label={
                        <div className={styles.remove_margin_bottom}>
                          <Text className={styles.form_label}>
                            {t('fields.healthCareorRelevantExperience')}
                          </Text>
                        </div>
                      }
                      colon={false}
                    />
                  </div>
                </div>
              </>
            ) : (
              <></>
            )}
            <>
              {userData?.type !== ROLES?.SUPER_ADMIN ? (
                <div className="row">
                  <div className="my-1 mt-2 d-flex">
                    <Text className={styles.field_heading}>
                      {t('onboarding.location')}
                    </Text>
                  </div>
                  {locationState.map((item: any, index: number) => (
                    <div
                      style={{ marginTop: index !== 0 ? '-1rem' : '0rem' }}
                      className="row d-flex justify-content-start align-items-center"
                    >
                      <div className="col-auto">
                        <Form.Item
                          name={`country_${index}`}
                          labelCol={{ span: 24 }}
                          className={styles.form_field}
                          label={
                            <div className={styles.label_div}>
                              <Text className={styles.form_label}>
                                {t('fields.country')}
                              </Text>
                            </div>
                          }
                          rules={[
                            {
                              required: true,
                              message: t('fields.countryError'),
                            },
                          ]}
                        >
                          <Select
                            value={item?.country}
                            onClick={() => {
                              if (canEdit && initial) {
                                Modal.confirm({
                                  title: t('modal.warning'),
                                  content: t('modal.confirmUpdateLocation'),
                                  okText: t('buttons.continue'),
                                  okButtonProps: {
                                    style: { background: Colors.primary, color: Colors.white },
                                  },
                                  cancelButtonProps: {
                                    style: { borderColor: Colors.primary, color: Colors.primary },
                                  },
                                  onOk: () => {
                                    setInitial(false);
                                  },
                                  onCancel: () => {
                                    setInitial(false);
                                  },
                                });
                              }
                            }}
                            onSelect={(_, selected) =>
                              handleCountryChange(selected, index, item.id)
                            }
                            placeholder={t('fields.countryPlaceholder')}
                            options={countries}
                            showSearch
                            aria-autocomplete="none"
                            filterOption={filterOption}
                            disabled={!canEdit || user?.createdBy}
                          />
                        </Form.Item>
                      </div>
                      <div className="col-auto">
                        <Form.Item
                          name={`state_${index}`}
                          labelCol={{ span: 24 }}
                          className={styles.form_field}
                          label={
                            <div className={styles.label_div}>
                              <Text className={styles.form_label}>
                                {t('fields.state')}
                              </Text>
                            </div>
                          }
                          rules={[
                            {
                              required: true,
                              message: t('fields.stateError'),
                            },
                          ]}
                        >
                          <Select
                            value={item[`state`]}
                            onChange={(_, option: any) =>
                              handleStateChange(
                                option,
                                item[`country`],
                                index,
                                item?.id
                              )
                            }
                            placeholder={t('fields.state')}
                            options={item?.states ?? []}
                            aria-autocomplete="none"
                            showSearch
                            filterOption={filterOption}
                            disabled={disabledLocationField(
                              item[`country`]?.length > 0
                            )}
                          />
                        </Form.Item>
                      </div>
                      {!item?.noCity && (
                        <div className="col-lg-auto">
                          <Form.Item
                            labelCol={{ span: 24 }}
                            name={`city_${index}`}
                            className={styles.form_field}
                            label={
                              <div className={styles.label_div}>
                                <Text className={styles.form_label}>
                                  {t('fields.city')}
                                </Text>
                              </div>
                            }
                            rules={[
                              {
                                required: !item?.noCity,
                                message: t('fields.errorCity'),
                              },
                            ]}
                          >
                            <Select
                              showSearch
                              value={item?.city}
                              onChange={(selected) =>
                                handleCityChange(
                                  selected.value || selected,
                                  item?.id
                                )
                              }
                              filterOption={filterOption}
                              aria-autocomplete="none"
                              placeholder={t('fields.city')}
                              options={item?.cities ?? []}
                              disabled={disabledLocationField(
                                item[`state`]?.length > 0
                              )}
                            />
                          </Form.Item>
                        </div>
                      )}
                      <div className="col-auto mt-3">
                        {index === 0 ? (
                          <>
                            {canEdit && !user?.createdBy && (
                              <Button
                                title={t('buttons.addLocation')}
                                btnClass="grey_btn"
                                buttonType="button"
                                disabled={user?.createdBy}
                                onBtnClick={() => {
                                  setLocationState((pre: any) => [
                                    ...pre,
                                    {
                                      id: Math.random() * 1000,
                                      [`city`]: '',
                                      [`state`]: '',
                                      [`country`]: '',
                                    },
                                  ]);
                                }}
                                icon={<Add fill={Colors.darkGrey} />}
                              />
                            )}{' '}
                          </>
                        ) : (
                          <>
                            {canEdit && (
                              <Button
                                btnClass="grey_btn"
                                buttonType="button"
                                onBtnClick={() =>
                                  Modal.confirm({
                                    title: t('modal.warning'),
                                    content: t('modal.confirmRemoveLocation'),
                                    okButtonProps: {
                                      style: { background: Colors.primary, color: Colors.white },
                                    },
                                    cancelButtonProps: {
                                      style: { borderColor: Colors.primary, color: Colors.primary },
                                    },
                                    onOk: () => {
                                      const arr = [...locationState];
                                      const filtedArr = arr.filter(
                                        (pre) => pre?.id !== item?.id
                                      );

                                      setLocationState(filtedArr);
                                      filtedArr?.map(
                                        ({ country, city, state }, ind) => {
                                          form.setFieldValue(
                                            `country_${ind}`,
                                            country
                                          );
                                          form.setFieldValue(
                                            `state_${ind}`,
                                            state
                                          );
                                          form.setFieldValue(
                                            `city_${ind}`,
                                            city
                                          );
                                        }
                                      );
                                    },
                                  })
                                }
                                icon={<Trash fill={Colors.darkGrey} />}
                              />
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <></>
              )}
            </>
          </div>
          <div
            className={`col-2 d-flex h-100 justify-content-center align-items-start ${styles.profile_form}`}
          >
            <div className="w-75 h-100  flex-column justify-content-end d-flex align-items-center">
              <div className={styles.profile_image}>
                <Spin spinning={isLoading}>
                  <img
                    src={
                      imageUrl
                        ? imageUrl
                        : require('../../assets/images/profileImage.png')
                    }
                    className="h-100 w-100"
                  />
                </Spin>
              </div>
              <div className="mt-3">
                <input
                  type="file"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  name="picture"
                />
                <Button
                  buttonType="button"
                  btnClass="simple_btn"
                  title={t('buttons.updatePicture')}
                  onBtnClick={() => fileInputRef.current?.click()}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row d-flex justify-content-between align-items-center mt-5">
          {passwordView ? (
            <div className="col-12">
              <ChangePassword
                setPasswordView={setPasswordView}
                passwordView={passwordView}
                comparePasswords={comparePasswords}
              />
            </div>
          ) : (
            <div />
          )}
        </div>
        <div className="row ">
          <div className="col-12 my-2 d-flex justify-content-between">
            <div className="col-auto">
              {!passwordView && (
                <Button
                  onBtnClick={() => setPasswordView(true)}
                  buttonType="button"
                  btnClass="simple_btn"
                  title={t('buttons.updatePassword')}
                />
              )}
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
};
