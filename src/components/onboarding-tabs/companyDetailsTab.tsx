import {
  Checkbox,
  DatePicker,
  Form,
  Select,
  SelectProps,
  Tag,
  Typography,
} from 'antd';
import { useForm } from 'antd/es/form/Form';
import { City, State } from 'country-state-city';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Add, Calendar, CloseCircle, Trash } from 'src/assets/svg';
import { filterOption, flattenLocationData } from 'src/constants/constants';
import { serviceOptions } from 'src/constants/roles';
import Colors from 'src/themes/colors';
import Button from '../button';
import { InputForm } from '../input-form';
import styles from './companyDetails.module.scss';

const { Text } = Typography;

interface companyTabProps {
  onFinishCompanyDetails: any;
  initialValues: any;
  selectedService: any;
  setSelectedService: any;
  setLocationState: any;
  locationState: any[];
}

type TagRender = SelectProps['tagRender'];

const CompanyDetailsTab = ({
  onFinishCompanyDetails,
  initialValues,
  selectedService,
  setSelectedService,
  setLocationState,
  locationState,
}: companyTabProps) => {
  const { t } = useTranslation();
  const [form] = useForm();
  const dateFormat = 'YYYY-MM-DD';

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        name: initialValues?.name,
        address: initialValues?.address,
        city: initialValues?.city,
        state: initialValues?.state,
        country: initialValues?.country,
        dateOfEstablishment: dayjs(initialValues?.establishedDate),
        service: initialValues?.serviceCategory,
      });
      setService(initialValues?.serviceCategory || []);
      if (initialValues?.location) {
        setLocationState(flattenLocationData(initialValues?.location, form));
      }
    } else {
      form.resetFields();
    }
  }, [initialValues]);

  type StateOption = { value: string; label: string };
  const [countries] = useState([
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
  ]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [states, setStates] = useState<StateOption[]>([]);
  const [cities, setCities] = useState<StateOption[]>([]);
  const [service, setService] = useState<any>([]);

  useEffect(() => {
    if (selectedCountry) {
      const countryStates = State.getStatesOfCountry(selectedCountry).map(
        (state) => ({
          value: state.isoCode,
          label: state.name,
        })
      );
      setStates(countryStates);
    }
  }, [selectedCountry]);

  const tagRender: TagRender = (props) => {
    const { label, value, closable, onClose } = props;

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

  useEffect(() => {
    setSelectedService(service);
  }, [service]);

  const sharedProps: SelectProps = {
    mode: 'multiple',
    style: { width: '100%' },
    maxTagCount: 'responsive',
  };

  useEffect(() => {
    if (selectedCountry && selectedState) {
      const stateCities = City.getCitiesOfState(
        selectedCountry,
        selectedState
      ).map((city) => ({
        value: city.name,
        label: city.name,
      }));
      setCities(stateCities);
    }
  }, [selectedCountry, selectedState]);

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

  return (
    <div>
      <Form
        autoComplete={'new-password'}
        onFinish={(values) => {
          if (selectedService?.length < 1) {
            return form.setFields([
              {
                name: 'service',
                errors: [t('fields.serviceError')],
              },
            ]);
          } else {
            onFinishCompanyDetails(values);
          }
        }}
        form={form}
        scrollToFirstError
        id="1"
        initialValues={{ remember: false }}
        name="form"
        requiredMark={false}
      >
        <div className="row  d-flex">
          <div className="col-lg-3">
            <InputForm
              name="name"
              className={styles.remove_margin_top}
              style={{ width: '21.563rem' }}
              customLabel={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>{t('fields.name')}</Text>
                </div>
              }
              colon={false}
              rules={[{ required: true, message: t('fields.nameError') }]}
            />
          </div>
        </div>
        {locationState.map((item, index) => (
          <div
            style={{ marginTop: index !== 0 ? '-0.5rem' : '0rem' }}
            className="row"
          >
            <div className="col-lg-auto">
              <Form.Item
                style={{ width: '21.563rem' }}
                name={`country_${index}`}
                labelCol={{ span: 24 }}
                aria-autocomplete="none"
                label={
                  <div className={styles.remove_margin_bottom}>
                    <Text className={styles.form_title}>
                      {t('fields.country')}
                    </Text>
                  </div>
                }
                rules={[{ required: true, message: t('fields.countryError') }]}
              >
                <Select
                  value={item?.country}
                  onSelect={(_, selected) =>
                    handleCountryChange(selected, index, item?.id)
                  }
                  placeholder={t('fields.countryPlaceholder')}
                  options={countries}
                  showSearch
                  filterOption={filterOption}
                />
              </Form.Item>
            </div>
            <div className="col-lg-auto">
              <Form.Item
                name={`state_${index}`}
                style={{ width: '21.563rem' }}
                labelCol={{ span: 24 }}
                label={
                  <div className={styles.remove_margin_bottom}>
                    <Text className={styles.form_title}>
                      {t('fields.state')}
                    </Text>
                  </div>
                }
                rules={[{ required: true, message: t('fields.stateError') }]}
              >
                <Select
                  aria-autocomplete="none"
                  value={item?.state}
                  onChange={(_, option: any) =>
                    handleStateChange(option, item[`country`], index, item?.id)
                  }
                  placeholder={t('fields.state')}
                  options={item?.states ?? []}
                  showSearch
                  filterOption={filterOption}
                />
              </Form.Item>
            </div>
            {!item?.noCity && (
              <div className="col-lg-auto">
                <Form.Item
                  style={{ width: '21.563rem' }}
                  name={`city_${index}`}
                  labelCol={{ span: 24 }}
                  label={
                    <div className={styles.remove_margin_bottom}>
                      <Text className={styles.form_title}>
                        {t('fields.city')}*
                      </Text>
                    </div>
                  }
                  rules={[
                    { required: !item?.noCity, message: t('fields.errorCity') },
                  ]}
                >
                  <Select
                    showSearch
                    aria-autocomplete="none"
                    value={item?.city}
                    onChange={(selected) =>
                      handleCityChange(selected.value || selected, item.id)
                    }
                    filterOption={filterOption}
                    placeholder={t('fields.city')}
                    options={item?.cities ?? []}
                    disabled={!item[`state`]}
                  />
                </Form.Item>
              </div>
            )}
            <div className="col-lg-auto" style={{ marginTop: '2.2rem' }}>
              {index === 0 ? (
                <Button
                  title={t('buttons.addLocation')}
                  btnClass="grey_btn"
                  buttonType="button"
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
              ) : (
                <Button
                  btnClass="grey_btn"
                  buttonType="button"
                  onBtnClick={() => {
                    const arr = [...locationState];
                    const filtedArr = arr.filter((pre) => pre?.id !== item?.id);
                    setLocationState(filtedArr);
                    filtedArr?.map(({ country, city, state }, ind) => {
                      form.setFieldValue(`country_${ind}`, country);
                      form.setFieldValue(`state_${ind}`, state);
                      form.setFieldValue(`city_${ind}`, city);
                    });
                  }}
                  icon={<Trash fill={Colors.darkGrey} />}
                />
              )}
            </div>
          </div>
        ))}
        <div className="row">
          <div className="col-lg-auto">
            <Form.Item
              style={{ width: '21.563rem' }}
              name="service"
              labelCol={{ span: 24 }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.service')}*
                  </Text>
                </div>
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
                          service?.length > 0 && service?.includes(menu?.label)
                        }
                      />
                      <div className={`col-auto mx-2 ${styles.drop_down_text}`}>
                        {menu?.label}
                      </div>
                    </div>
                  </div>
                )}
                options={serviceOptions.map((item: { name: string }) => ({
                  label: item.name,
                  value: item.name,
                }))}
              />
            </Form.Item>
          </div>
          <div className="col-auto flex-column d-flex">
            <Form.Item
              name={'dateOfEstablishment'}
              initialValue={dayjs(initialValues?.establishedDate)}
              labelCol={{ span: 24 }}
              style={{ marginBottom: '0.5rem' }}
              getValueProps={(i) => ({
                value: i === undefined ? undefined : dayjs(i),
              })}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.dateOfEstablish')}
                  </Text>
                </div>
              }
              rules={[
                {
                  type: 'object',
                  required: true,
                  message: t('fields.dateOfEstablishError'),
                },
              ]}
            >
              <DatePicker
                suffixIcon={<Calendar />}
                disabledDate={(curr) => curr.isAfter(dayjs())}
                format={dateFormat}
                allowClear={false}
                style={{ width: '13.875rem' }}
              />
            </Form.Item>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default CompanyDetailsTab;
