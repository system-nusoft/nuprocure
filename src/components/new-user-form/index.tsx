import { Form, Select, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { City, State } from 'country-state-city';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Add, Trash } from 'src/assets/svg';
import {
  filterOption,
  flattenLocationData,
  locationObj,
} from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { getLocationData } from 'src/store/selectors/features/getLocation';
import { getLoginData } from 'src/store/selectors/features/login';
import { getManagedUserRolesData } from 'src/store/selectors/features/managedUserRole';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import Button from '../button';
import { InputForm } from '../input-form';
import { DisplayNotification } from '../notification/notification';
import styles from './styles.module.scss';

const { Text } = Typography;
const { Option } = Select;

interface modalProps {
  onCancel: () => void;
  initialValues: any;
  page: number;
  editValues?: any;
}

export const NewUserForm = ({
  onCancel,
  initialValues,
  page,
  editValues,
}: modalProps) => {
  const { t } = useTranslation();
  const [form] = useForm();
  const roles: any = useSelector(getManagedUserRolesData);
  const userData = useSelector(getLoginData);
  const dispatch = useDispatch();
  const locations: any = useSelector(getLocationData);
  const [countries, setCountries] = useState<
    { label: string; value: string }[] | []
  >([]);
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

  useEffect(() => {
    if (locations && userData?.type !== ROLES.SUPER_ADMIN) {
      setCountries(
        locations?.countries?.map((i: { country: string }) => ({
          label: i?.country,
          value: i?.country,
        }))
      );
    }

    if (userData?.type === ROLES.SUPER_ADMIN) {
      setCountries([
        { value: 'US', label: 'United States' },
        { value: 'CA', label: 'Canada' },
      ]);
    }
  }, [locations]);

  useEffect(() => {
    if (editValues?.location?.countries?.length > 0) {
      setLocationState(flattenLocationData(editValues?.location, form));
    }
  }, [editValues]);

  const onFinish = (val: any) => {
    const params: {
      name: string;
      role: Array<string>;
      email?: string;
      designation: string;
      department: string;
      location: { countries: any[] };
    } = {
      name: val?.name,
      role: [val?.group],
      designation: val?.designation,
      department: val?.department,
      location: { countries: locationObj(locationState) },
    };

    if (editValues) {
      dispatch(
        RequestAppAction.editManagedUser({
          data: params,
          id: editValues?.id,
          cbSuccess: () => {
            DisplayNotification({
              type: 'success',
              message: t('forgetPassword.userUpdated'),
            });
            dispatch(
              RequestAppAction.fetchManagedUser({
                id: userData?.id,
                page: page,
              })
            );
            onCancel();
          },
          cbFailure: (e: string) => {
            DisplayNotification({
              type: 'error',
              message: e,
            });
          },
        })
      );
    } else {
      if (!initialValues?.email) {
        params['email'] = val?.email;
      }

      dispatch(
        RequestAppAction.fetchAddUser({
          param: params,
          id: userData?.id,
          cbSuccess: () => {
            DisplayNotification({
              type: 'success',
              message: t('forgetPassword.userCreated'),
            });
            dispatch(
              RequestAppAction.fetchManagedUser({
                id: userData?.id,
                page: page,
              })
            );
            onCancel();
          },
          cbFailure: (e: string) => {
            DisplayNotification({
              type: 'error',
              message: e,
            });
          },
        })
      );
    }
  };

  function toTitleCase(str: string) {
    return str.replace(/\w\S*/g, function (txt) {
      return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
  }

  const handleCountryChange = (selected: any, index: number, id: number) => {
    form.setFieldValue(`state_${index}`, '');
    form.setFieldValue(`city_${index}`, '');

    if (userData?.type !== ROLES.SUPER_ADMIN) {
      const countryStates = locations?.countries
        .filter((country: any) => country.country === selected?.value)
        .flatMap((country: any) =>
          country.states.map((state: { state: string }) => ({
            value: state.state,
            label: state.state,
          }))
        );

      setTimeout(() => {
        setLocationState((prevData: any) =>
          prevData.map((item: any) =>
            item?.id === id
              ? {
                  ...item,
                  [`country`]: selected?.label,
                  states: countryStates,
                }
              : item
          )
        );
      }, 200);
    } else {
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
    }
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
    index: number,
    selectedCountry?: string,
    selected?: any,
    id?: string
  ) => {
    form.setFieldValue(`city_${index}`, '');

    if (userData?.type !== ROLES.SUPER_ADMIN) {
      const statesCities = locations.countries
        .flatMap((country: { states: any[] }) => country.states)
        .filter((state: { state: string }) => state?.state === value)
        .flatMap((state: { cities: string[] }) => state?.cities);

      setTimeout(() => {
        setLocationState((prevData: any) =>
          prevData.map((item: any) =>
            item?.id === id
              ? {
                  ...item,
                  [`state`]: selected?.label,
                  cities: statesCities?.map((i: string) => ({
                    label: i,
                    value: i,
                  })),
                  [`city`]: undefined,
                  noCity:
                    statesCities?.length < 1 ||
                    statesCities?.includes(selected?.label),
                }
              : item
          )
        );
      }, 200);
    } else {
      form.setFieldValue(`city_${index}`, '');
      const statesCities = City.getCitiesOfState(
        selectedCountry === 'Canada' ? 'CA' : 'US',
        value?.value || value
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
                  [`state`]: selected?.label,
                  cities: statesCities,
                  [`city`]: undefined,
                  noCity: statesCities?.length < 1,
                }
              : item
          )
        );
      }, 200);
    }
  };

  useLayoutEffect(() => {
    dispatch(RequestAppAction.getLocation({ userId: userData?.id }));
  }, []);

  return (
    <Form
      form={form}
      onFinish={onFinish}
      name="userDetails"
      scrollToFirstError
      requiredMark={false}
      className="d-flex gap-2 flex-column"
    >
      <InputForm
        name="name"
        customLabel={
          <div>
            <Text className={styles.form_title}>{t('fields.name')}</Text>
          </div>
        }
        initialValue={initialValues?.name}
        colon={false}
        rules={[{ required: true, message: t('fields.nameError') }]}
        placeholder={t('fields.name')}
      />
      <InputForm
        name="email"
        disabled={initialValues?.email ? true : false}
        initialValue={initialValues?.email}
        customLabel={
          <div>
            <Text className={styles.form_title}>{t('fields.email')}</Text>
          </div>
        }
        colon={false}
        rules={[
          { required: true, message: t('fields.emailError') },
          { type: 'email', message: t('fields.validEmail') },
        ]}
        placeholder={t('fields.email')}
      />

      <InputForm
        name="designation"
        initialValue={initialValues?.designation}
        rules={[{ required: true, message: t('fields.designationError') }]}
        customLabel={
          <div>
            <Text className={styles.form_title}>{t('fields.designation')}</Text>
          </div>
        }
        colon={false}
        placeholder={t('fields.designation')}
      />
      <InputForm
        name="department"
        initialValue={initialValues?.department}
        rules={[{ required: true, message: t('fields.departmentError') }]}
        customLabel={
          <div>
            <Text className={styles.form_title}>{t('fields.department')}</Text>
          </div>
        }
        colon={false}
        placeholder={t('fields.department')}
      />
      {locationState?.map((item: any, index) => (
        <div className="row d-flex align-items-center justify-content-start">
          <div className="col-4">
            <Form.Item
              name={`country_${index}`}
              style={{ marginBottom: 0 }}
              labelCol={{ span: 24 }}
              label={
                <Text className={styles.form_title}>{t('fields.country')}</Text>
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
                aria-autocomplete="none"
                showSearch
                filterOption={filterOption}
              />
            </Form.Item>
          </div>
          <div className="col-3">
            <Form.Item
              name={`state_${index}`}
              labelCol={{ span: 24 }}
              style={{ marginBottom: 0 }}
              label={
                <Text className={styles.form_title}>{t('fields.state')}</Text>
              }
              rules={[{ required: true, message: t('fields.stateError') }]}
            >
              <Select
                value={item?.states?.find(
                  (s: string) => s === item[`state_${index}`]
                )}
                onChange={(selected, value) =>
                  handleStateChange(
                    selected,
                    index,
                    item[`country`],
                    value,
                    item?.id
                  )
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
            <div className="col-3">
              <Form.Item
                name={`city_${index}`}
                labelCol={{ span: 24 }}
                style={{ marginBottom: 0 }}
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
                  aria-autocomplete="none"
                  value={item?.city}
                  onChange={(selected) =>
                    handleCityChange(selected.value || selected, item?.id)
                  }
                  filterOption={filterOption}
                  placeholder={t('fields.city')}
                  options={item?.cities ?? []}
                  disabled={!item[`state`]}
                />
              </Form.Item>
            </div>
          )}
          <div style={{ marginTop: '2.4rem' }} className="col-2">
            {index === 0 ? (
              <Button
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
      <Form.Item
        name={'group'}
        style={{ marginBottom: 0 }}
        labelCol={{ span: 24 }}
        initialValue={
          initialValues?.role?.length > 0
            ? initialValues?.role[0]?.id
            : Array.isArray(roles?.items) && roles?.items?.length > 0
            ? roles?.items[0]?.id
            : ''
        }
        label={<Text className={styles.form_title}>{t('fields.group')}</Text>}
        rules={[{ required: true, message: t('fields.groupError') }]}
      >
        <Select placeholder="Select User Status">
          {Array.isArray(roles?.items) &&
            roles?.items?.map((role: any) => (
              <Option key={role?.id} value={role?.id}>
                {toTitleCase(role?.name?.toString())}
              </Option>
            ))}
        </Select>
      </Form.Item>

      <div className="row mt-5 d-flex justify-content-between">
        <div className="col-auto">
          <Button
            buttonType="button"
            btnClass="outlined_btn"
            onBtnClick={onCancel}
            title={t('buttons.cancel')}
          />
        </div>
        <div className="col-auto">
          <Button
            buttonType="submit"
            title={editValues ? t('buttons.save') : t('buttons.sendInvite')}
          />
        </div>
      </div>
    </Form>
  );
};
