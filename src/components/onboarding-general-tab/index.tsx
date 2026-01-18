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
import { ChangeEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Add, Calendar, CloseCircle, Trash } from 'src/assets/svg';
import { filterOption, flattenLocationData } from 'src/constants/constants';
import { serviceOptions } from 'src/constants/roles';
import Colors from 'src/themes/colors';
import Button from '../button';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const dateFormat = 'MM-DD-YYYY';

const { Text } = Typography;
const { Option } = Select;

interface companyTabProps {
  onFinishGeneral: any;
  initialValues?: any;
  selectedService: any;
  setSelectedService: any;
  setLocationState: any;
  locationState: any[];
}

type TagRender = SelectProps['tagRender'];
type StateOption = { value: string; label: string };
const OnboardingGeneralTab = ({
  onFinishGeneral,
  initialValues,
  selectedService,
  setSelectedService,
  locationState,
  setLocationState,
}: companyTabProps) => {
  const { t } = useTranslation();
  const [form] = useForm();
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

  useEffect(() => {
    form.setFieldsValue({
      name: initialValues?.name,
      city: initialValues?.city,
      state: initialValues?.state,
      country: initialValues?.country,
      dateOfEstablishment: initialValues?.establishedDate,
      taxIdentificationNumber: initialValues?.einNumber,
      duns: initialValues?.duns,
      primaryContactDetails: initialValues?.address,
      corporateAddress: initialValues?.contactAddress,
      service: initialValues?.serviceCategory,
    });

    if (initialValues?.location) {
      setLocationState(flattenLocationData(initialValues?.location, form));
    }

    setService(initialValues?.serviceCategory || []);
  }, [initialValues]);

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

  const sharedProps: SelectProps = {
    mode: 'multiple',
    style: { width: '100%' },
    maxTagCount: 'responsive',
  };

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
  return (
    <div>
      <Form
        onFinish={(values) => {
          if (selectedService?.length < 1) {
            return form.setFields([
              {
                name: 'service',
                errors: [t('fields.serviceError')],
              },
            ]);
          } else {
            onFinishGeneral(values);
          }
        }}
        form={form}
        id="1"
        layout="vertical"
        scrollToFirstError
        initialValues={{ remember: false }}
        name="form"
        requiredMark={false}
      >
        <div style={{ marginTop: '-1.2rem' }} className="row">
          <div className="col-lg-12">
            <InputForm
              name="name"
              style={{ width: '21.563rem' }}
              className={styles.remove_margin_top}
              customLabel={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>{t('fields.name')}*</Text>
                </div>
              }
              colon={false}
              rules={[{ required: true, message: t('fields.nameError') }]}
              placeholder={t('fields.name')}
            />
          </div>
        </div>
        {locationState.map((item, index) => (
          <div
            style={{ marginTop: index !== 0 ? '-1.75rem' : '0rem' }}
            className="row"
          >
            <div className="col-lg-auto">
              <Form.Item
                style={{ width: '21.563rem' }}
                name={`country_${index}`}
                labelCol={{ span: 24 }}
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
                  aria-autocomplete="none"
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
                  value={item?.state}
                  onChange={(_, option: any) =>
                    handleStateChange(option, item[`country`], index, item?.id)
                  }
                  placeholder={t('fields.state')}
                  options={item?.states ?? []}
                  showSearch
                  aria-autocomplete="none"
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
                        {t('fields.city')}
                      </Text>
                    </div>
                  }
                  rules={[
                    { required: !item?.noCity, message: t('fields.errorCity') },
                  ]}
                >
                  <Select
                    showSearch
                    value={item?.city}
                    onChange={(selected) =>
                      handleCityChange(selected.value || selected, item.id)
                    }
                    filterOption={filterOption}
                    aria-autocomplete="none"
                    placeholder={t('fields.city')}
                    options={item?.cities ?? []}
                    disabled={!item[`state`]}
                  />
                </Form.Item>
              </div>
            )}
            <div className="col-lg-auto mt-5">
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

        <div style={{ marginTop: '-1.5rem' }} className="row">
          <div className="col-lg-auto">
            <Form.Item
              name={'dateOfEstablishment'}
              initialValue={dayjs(initialValues?.establishedDate)}
              style={{ marginBottom: '0.5rem', width: '21.563rem' }}
              getValueProps={(i) => ({
                value: i === undefined ? undefined : dayjs(i),
              })}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.dateOfEstablish')}*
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
                style={{ width: '100%', marginTop: '-0.7rem' }}
                disabledDate={(curr) => curr.isAfter(dayjs())}
                suffixIcon={<Calendar />}
                placeholder={'MM-DD-YYYY'}
                format={dateFormat}
                allowClear={false}
              />
            </Form.Item>
          </div>
          <div className="col-lg-auto">
            <InputForm
              name="taxIdentificationNumber"
              className={styles.remove_margin_top}
              style={{ width: '21.563rem' }}
              onInput={handleInput}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.taxIdentificationNumber')}*
                  </Text>
                </div>
              }
              colon={false}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              name="duns"
              style={{ width: '21.563rem' }}
              className={styles.remove_margin_top}
              onlyNumbers
              maxLength={9}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>{t('fields.duns')}*</Text>
                </div>
              }
              colon={false}
            />
          </div>
        </div>

        <div style={{ marginTop: '-0.5rem' }} className="row">
          <div className="col-lg-auto">
            <InputForm
              name="corporateAddress"
              style={{ width: '21.563rem' }}
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.corporateAddress')}*
                  </Text>
                </div>
              }
              colon={false}
              rules={[
                { required: true, message: t('fields.corporateAddressError') },
              ]}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              style={{ width: '21.563rem' }}
              name="primaryContactDetails"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.primaryContactDetails')}*
                  </Text>
                </div>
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
        </div>
      </Form>
    </div>
  );
};

export default OnboardingGeneralTab;
