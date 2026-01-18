import {
  Checkbox,
  Form,
  Input,
  Select,
  SelectProps,
  Tag,
  Typography,
} from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Close, CloseCircle, Filter } from 'src/assets/svg';
import { createServiceQueryParam, filterOption } from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { genderTypes, SERVICECATEGORY } from 'src/constants/roles';
import { STATUS } from 'src/constants/status-types';
import { usersSearchObject } from 'src/constants/types';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import Button from '../button';
import { DisplayNotification } from '../notification/notification';
import styles from './style.module.scss';

interface props {
  selectedSdi: string[];
  setSelectedSdi: any;
  onChange: any;
  value: string;
  currentPage: number;
  setListLoading: (value: boolean) => void;
  validateSdi: any;
}

type StateOption = { value: string; label: string };
const { Text } = Typography;
type TagRender = SelectProps['tagRender'];

const sharedProps: SelectProps = {
  mode: 'multiple',
  style: { width: '100%' },
  maxTagCount: 'responsive',
};

const AdvanceSearch = ({
  selectedSdi,
  setSelectedSdi,
  value,
  setListLoading,
  currentPage,
  validateSdi,
}: props) => {
  const [view, setView] = useState(false);
  const { t } = useTranslation();
  const [form] = useForm();
  const [initialLoad, setInitialLoad] = useState(true);
  const dispatch = useDispatch();
  const [applySearch, setApplySearch] = useState(false);
  const [service, setService] = useState<any>([]);
  const [hoverState, setHoverState] = useState(false);

  useEffect(() => {
    selectAllServiceValues();
  }, []);

  const tagRender: TagRender = (props) => {
    const { label, value, closable } = props;

    return (
      <Tag
        color={Colors.grey}
        closable={closable}
        onClose={() => {
          setSelectedSdi(selectedSdi.filter((i: string) => i !== value));
        }}
        closeIcon={<CloseCircle />}
        style={{ marginInlineEnd: 4, color: Colors.black, fontWeight: '300' }}
      >
        {`${label}`?.split(' ')[0]}
      </Tag>
    );
  };

  const tagRenderService: TagRender = (props) => {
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

  const validateService = (category: string[]) => {
    const serviceTypeValues = Object.values(SERVICECATEGORY);
    const containsAllGenderTypes = serviceTypeValues.every((type) =>
      category.includes(type)
    );
    if (category?.length === 0) {
      return null;
    }
    if (containsAllGenderTypes) {
      return null;
    }
    return createServiceQueryParam(category);
  };

  const fetchData = () => {
    dispatch(
      RequestAppAction.fetchSupplierData({
        data: fetchAdvanceSearch(),
        sdi: selectedSdi?.length > 0 ? validateSdi(selectedSdi) : null,
        service: service?.length > 0 ? validateService(service) : null,
        cbSuccess: () => {
          setListLoading(false);
        },
        cbFailure: (e) => DisplayNotification({ type: 'error', message: e }),
      })
    );
  };

  const onAccept = () => {
    fetchData();
    setView(false);
  };

  useEffect(() => {
    form.setFieldValue('service', service);
  }, [service]);

  useEffect(() => {
    form.setFieldValue('diversity', selectedSdi);
  }, [selectedSdi]);

  const selectAllGenderValues = () => {
    const genderValues: string[] = Object.values(genderTypes);
    setSelectedSdi(genderValues);
  };

  const selectAllServiceValues = () => {
    const serviceValues: string[] = Object.values(SERVICECATEGORY);
    setService(serviceValues);
  };

  const resetSearch = () => {
    form.setFieldsValue({
      searchProduct: '',
      searchByLocation: '',
    });
    selectAllGenderValues();
    selectAllServiceValues();
    dispatch(
      RequestAppAction.fetchSupplierData({
        data: fetchAdvanceSearch(),
        cbSuccess: () => {
          setListLoading(false);
        },
        cbFailure: (e) => {
          DisplayNotification({ type: 'error', message: e });
        },
      })
    );
  };

  const fetchAdvanceSearch = () => {
    const obj: usersSearchObject = {
      status: STATUS.ACTIVE,
      page: currentPage,
      limit: limit,
    };
    const productValue = form.getFieldValue('searchProduct');
    const searchByLocation = form.getFieldValue('searchByLocation');
    if (value?.length > 0) {
      obj['search'] = value;
    }
    if (productValue) {
      obj['product'] = productValue;
    }

    if (searchByLocation) {
      obj['location'] = searchByLocation;
    }

    return obj;
  };

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (initialLoad) {
        setInitialLoad(false);
      } else {
        fetchData();
      }
    }, 1000);

    return () => {
      clearTimeout(debounce);
    };
  }, [value]);

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const validateAdvanceFilter = () => {
    const productValue = form.getFieldValue('searchProduct');
    const searchByLocation = form.getFieldValue('searchByLocation');
    if (
      productValue?.length > 0 ||
      searchByLocation?.length > 0 ||
      selectedSdi?.length !== 8 ||
      service?.length !== 13
    ) {
      setApplySearch(true);
    } else {
      setApplySearch(false);
    }
  };

  useEffect(() => {
    validateAdvanceFilter();
  }, [view, applySearch]);

  return (
    <>
      <div className="cursor_pointer">
        <div
          onMouseEnter={() => {
            setHoverState(true);
          }}
          onMouseLeave={() => {
            setHoverState(false);
          }}
          className={styles.btn_class}
        >
          <Button
            btnClass={applySearch ? 'filled_btn' : 'white_btn'}
            icon={
              <Filter
                fill={
                  hoverState
                    ? Colors.primary
                    : applySearch
                      ? Colors.white
                      : Colors.lightIcon
                }
              />
            }
            onBtnClick={() => setView(!view)}
            title={t('buttons.advanceSearch')}
          />
        </div>
      </div>
      <div
        className={
          view
            ? `position-absolute d-block shadow  bg-white rounded ${styles.main_view}`
            : 'd-none'
        }
      >
        <Form onFinish={onAccept} name="advanceSearch" form={form}>
          <div className={styles.heading_view}>
            <Text className={styles.text}>{t('buttons.advanceSearch')}</Text>
            <div className="cursor_pointer" onClick={() => setView(false)}>
              <Close />
            </div>
          </div>
          <div className={styles.search_view}>
            <div className="row">
              <div className="col-12 mt-3">
                <Form.Item
                  style={{ margin: 0 }}
                  className={styles.form_field}
                  name="searchProduct"
                  required={false}
                  labelCol={{ span: 24 }}
                  label={
                    <div
                      style={{
                        marginBottom: -10,
                      }}
                    >
                      <Text className={styles.form_label}>
                        {t('proposal.searchByProduct')}
                      </Text>
                    </div>
                  }
                >
                  <Input placeholder={t('proposal.searchByProduct')} />
                </Form.Item>
              </div>
              <div className="col-12">
                <Form.Item
                  style={{ margin: 0 }}
                  className={styles.form_field}
                  name="searchByLocation"
                  required={false}
                  labelCol={{ span: 24 }}
                  label={
                    <div
                      style={{
                        marginBottom: -10,
                      }}
                    >
                      <Text className={styles.form_label}>
                        {t('fields.searchByLocation')}
                      </Text>
                    </div>
                  }
                >
                  <Input placeholder={t('fields.searchByLocation')} />
                </Form.Item>
              </div>
              <div className="col-12">
                <Form.Item
                  className={styles.form_field}
                  name="diversity"
                  required={false}
                  labelCol={{ span: 24 }}
                  label={
                    <div
                      style={{
                        marginBottom: -10,
                      }}
                    >
                      <Text className={styles.form_label}>
                        {t('fields.diversity')}
                      </Text>
                    </div>
                  }
                >
                  <Select
                    value={selectedSdi}
                    tagRender={tagRender}
                    onChange={(value) => {
                      setSelectedSdi(value);
                    }}
                    {...sharedProps}
                    optionRender={(menu: any) => (
                      <div
                        style={{ position: 'absolute', zIndex: 1 }}
                        className="row"
                      >
                        <div className="col-auto d-flex">
                          <Checkbox
                            checked={
                              selectedSdi?.length > 0 &&
                              selectedSdi?.includes(menu?.label)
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
                    placeholder={t('fields.diversity')}
                    options={Object.values(genderTypes).map((i) => ({
                      label: i,
                      value: i,
                    }))}
                  />
                </Form.Item>
              </div>
              <div className="col-12">
                <Form.Item
                  name="service"
                  style={{ margin: 0, marginTop: '-1rem' }}
                  labelCol={{ span: 24 }}
                  label={
                    <span style={{ marginBottom: '-0.5rem' }}>
                      <Text className={styles.form_label}>
                        {t('fields.service')}
                      </Text>
                    </span>
                  }
                >
                  <Select
                    showSearch
                    allowClear
                    tagRender={tagRenderService}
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
            <div className="row d-flex align-items-end justify-content-end py-3">
              <div className="col-auto">
                <Button
                  onBtnClick={() => (setView(false), resetSearch())}
                  btnClass="outlined_btn"
                  buttonType="button"
                  title={t('buttons.reset')}
                />
              </div>
              <div className="col-auto">
                <Button
                  buttonType="submit"
                  btnClass="filled_btn"
                  title={t('buttons.apply')}
                />
              </div>
            </div>
          </div>
        </Form>
      </div>
    </>
  );
};

export default AdvanceSearch;
