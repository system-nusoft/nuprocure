import {
  Collapse,
  CollapseProps,
  Divider,
  Modal,
  Spin,
  Typography,
} from 'antd';
import { useForm } from 'antd/es/form/Form';
import { CSSProperties, useEffect, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { RightArrow } from 'src/assets/svg';
import AttachmentTab from 'src/components/attachment-tab';
import Button from 'src/components/button';
import CompanyContactTab from 'src/components/company-contact-tab';
import NavBar from 'src/components/nav-bar';
import { DisplayNotification } from 'src/components/notification/notification';
import OnboardingCommoditiesTab from 'src/components/onboarding-commodities-tab';
import OnboardingGeneralTab from 'src/components/onboarding-general-tab';
import CompanyDetailsTab from 'src/components/onboarding-tabs/companyDetailsTab';
import OnboardingDiversityTab from 'src/components/onboardingDiversityTab';
import OnboardingBussinessExperiance from 'src/components/organization-bussiness';
import { ROUTES } from 'src/components/side-bar/types';
import TableButtons from 'src/components/table-button';
import { locationObj } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { LocalStorageService } from 'src/services/local-storage';
import {
  getOrganizationData,
  getOrganizationLoading,
} from 'src/store/selectors/features/getOrganization';
import {
  getIsVerified,
  getLoginData,
} from 'src/store/selectors/features/login';
import { postOrganizationLoading } from 'src/store/selectors/features/organization';
import RequestAppAction from 'src/store/slices/appActions';
import RequestAuthAction from 'src/store/slices/authActions';
import { clearOrganization } from 'src/store/slices/features/organization';
import Colors from 'src/themes/colors';
import styles from './onborading.module.scss';

const { Text } = Typography;

const localStorage = new LocalStorageService();

interface imageArrProps {
  imageUrl: string;
  imageName: string;
  fileType: string;
}
type StepChecker = { [key: string]: () => boolean };

const Onboarding: React.FC = () => {
  const { t } = useTranslation();
  const [currentTab, setCurrentTab] = useState('');
  const [active, setActive] = useState(1);
  const location = useLocation();
  const [userId, setUserId] = useState('');
  const [companyDetails, setCompanyDetails] = useState({});
  const dispatch = useDispatch();
  const initialValues: any = useSelector(getOrganizationData);
  const isVerified = useSelector(getIsVerified);
  const user = useSelector(getLoginData);
  const [requiredFields, setRequiredFields] = useState('');
  const [errorModal, setErrorModal] = useState(false);
  const [selectedService, setSelectedService] = useState([]);
  const [diversity, setDiversity] = useState([]);
  const [commoditiesData, setCommoditiesData] = useState<any>(null);
  const [genderFieldsData, setGenderFieldsData] = useState<any>(null);
  const [bussinessFieldsData, setBusinessFieldsData] = useState<any>(false);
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
  const navigate = useNavigate();

  const isLoadingGet = useSelector(getOrganizationLoading);
  const isLoading = useSelector(postOrganizationLoading);
  const [uploudedFiles, setUploadedFiles] = useState<
    Array<imageArrProps | null>
  >([]);
  const [form] = useForm();

  useLayoutEffect(() => {
    if (location.state?.id) {
      setUserId(location.state?.id);
      dispatch(clearOrganization());
      setSelectedService([]);
      setDiversity([]);
      dispatch(RequestAppAction.getOrganization({ id: location.state?.id }));
    } else {
      setTimeout(() => {
        navigate(ROUTES.LOGIN);
      }, 0);
    }

    return () => {
      dispatch(clearOrganization());
      setSelectedService([]);
      setDiversity([]);
      setUserId('');
    };
  }, []);

  const isBuyer = location?.state?.type === ROLES.BUYER;
  const expectedActive = isBuyer ? 4 : 6;

  const tableButtons = [
    {
      title: t('onboarding.companyDetails'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          setActive(1);
        } else {
          setActive(1);
        }
      },
    },
    {
      title: t('onboarding.authorizedContactDetails'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (companyDetails?.hasOwnProperty('name')) setActive(2);
        } else {
          if (companyDetails?.hasOwnProperty('name')) setActive(2);
        }
      },
    },
    {
      title: t('onboarding.attachment'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactTitle')
          )
            setActive(3);
        } else {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactTitle')
          )
            setActive(3);
        }
      },
    },
    {
      title: t('onboarding.approval'),
      onPress: () => { },
    },
  ];

  const tableButtonsSupplier = [
    {
      title: t('onboarding.companyInformation'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          setActive(1);
        } else {
          setActive(1);
        }
      },
    },
    {
      title: t('onboarding.contactInformation'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (companyDetails?.hasOwnProperty('name')) setActive(2);
        } else {
          if (companyDetails?.hasOwnProperty('name')) setActive(2);
        }
      },
    },
    {
      title: t('onboarding.diversity'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName')
          ) {
            setActive(3);
          }
        } else {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName')
          ) {
            setActive(3);
          }
        }
      },
    },
    {
      title: t('onboarding.bussinessExperiance'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName') &&
            companyDetails?.hasOwnProperty('ownerGender')
          ) {
            setActive(4);
          }
        } else {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName') &&
            companyDetails?.hasOwnProperty('ownerGender')
          ) {
            setActive(4);
          }
        }
      },
    },
    {
      title: t('onboarding.extentedCompanyProfileDocuments'),
      onPress: () => {
        if (
          currentTab !== t('onboarding.approval') &&
          active !== expectedActive
        ) {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName') &&
            companyDetails?.hasOwnProperty('ownerGender') &&
            companyDetails?.hasOwnProperty('healthCare')
          ) {
            setActive(5);
          }
        } else {
          if (
            companyDetails?.hasOwnProperty('name') &&
            companyDetails?.hasOwnProperty('contactName') &&
            companyDetails?.hasOwnProperty('ownerGender') &&
            companyDetails?.hasOwnProperty('healthCare')
          ) {
            setActive(5);
          }
        }
      },
    },
    {
      title: t('onboarding.approval'),
    },
  ];
  const onFinishCompanyAttachments = () => {
    const images: any = [];

    uploudedFiles?.map((e: any) => {
      if (e?.imageUrl?.fileUrl) {
        images.push({
          fileUrl: e?.imageUrl?.fileUrl,
        });
      } else {
        images.push({ fileUrl: e?.imageUrl });
      }
    });

    const data: any = {
      ...companyDetails,
      attachments: images,
    };
    if (companyDetails?.hasOwnProperty('contactName')) {
      data['verified'] = true;
    }

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('message.success'),
          });
          form.resetFields();
          setTimeout(async () => {
            setActive(4);
            //for temp if sending verified then
            await localStorage.persist('verfiedUser', userId);
          }, 1000);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const onFinishSupplierAttachments = () => {
    const images: any = [];

    uploudedFiles?.map((e: any) => {
      if (e?.imageUrl?.fileUrl) {
        images.push({
          fileUrl: e?.imageUrl?.fileUrl,
        });
      } else {
        images.push({ fileUrl: e?.imageUrl });
      }
    });

    const data: any = {
      ...companyDetails,
      attachments: images,
    };
    if (
      companyDetails?.hasOwnProperty('name') &&
      companyDetails?.hasOwnProperty('contactName') &&
      companyDetails?.hasOwnProperty('ownerGender') &&
      companyDetails?.hasOwnProperty('healthCare')
    ) {
      data['verified'] = true;
    }

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('message.success'),
          });
          form.resetFields();
          setTimeout(async () => {
            if (data?.verified === true) {
              //for temp if sending verified then
              await localStorage.persist('verfiedUser', userId).then(() => {
                setActive(6);
              });
            }
          }, 1000);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const extras = (key: string, property: string[]) => (
    <div className={styles.remove_margin_top}>
      {key !== active.toString() ? (
        <>
          {property.includes(key) ? (
            <Button
              id={key}
              onBtnClick={() => {
                if (companyDetails?.hasOwnProperty('name')) {
                  setActive(parseInt(key));
                }
              }}
              title={t('buttons.edit')}
            />
          ) : (
            <></>
          )}
        </>
      ) : (
        <Button
          id={key}
          key="submit"
          onBtnClick={() => {
            const validate = companyDetails?.hasOwnProperty('name');
            const isBuyer = location?.state?.type === ROLES.BUYER;
            const isSupplier = location?.state?.type === ROLES.SUPPLIER;

            if (validate && isBuyer && key === '3') {
              onFinishCompanyAttachments();
            }

            if (validate && isSupplier && key === '5') {
              onFinishSupplierAttachments();
            }
          }}
          buttonType={'submit'}
          title={t('buttons.saveAndContinue')}
        />
      )}
    </div>
  );

  useEffect(() => {
    if (initialValues) {
      const data = {
        name: initialValues.name,
        address: initialValues.address,
        city: initialValues.city,
        state: initialValues.state,
        country: initialValues.country,
        crNumber: '0',
        establishedDate: initialValues.establishedDate,
        type: initialValues.type,
        activity: initialValues.activity,
      };

      setCompanyDetails(data);
    }
  }, [initialValues]);

  const onFinishCompanyDetails = (values: any) => {
    const { name, address, dateOfEstablishment, typeOfCompany, activity } =
      values;

    const data = {
      name: name,
      address: address,
      location: { countries: locationObj(locationState) },
      crNumber: '0',
      establishedDate: dateOfEstablishment,
      type: typeOfCompany,
      activity: activity,
      serviceCategory: selectedService,
    };
    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(2);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const onFinishGeneral = (values: any) => {
    const {
      name,
      dateOfEstablishment,
      taxIdentificationNumber,
      duns,
      corporateAddress,
      primaryContactDetails,
    } = values;

    const data = {
      name: name,
      crNumber: '0',
      establishedDate: dateOfEstablishment,
      einNumber: taxIdentificationNumber,
      duns: duns,
      address: primaryContactDetails,
      contactAddress: corporateAddress,
      serviceCategory: selectedService,
      location: { countries: locationObj(locationState) },
    };

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(2);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };
  const onFinishCommodities = (values: any) => {
    const {
      contactName,
      phone,
      mobile,
      jobTitle,
      contactEmail,
      legalCompanyStructure,
      companyOwnership,
      ownerDetails,
      annualSales,
      naicsCode,
    } = values;

    const data = {
      ...companyDetails,
      location: { countries: locationObj(locationState) },
      contactName: contactName,
      contactTitle: jobTitle,
      contactPhone: phone,
      contactMobile: mobile,
      contactEmail: contactEmail,
      legalStructure: legalCompanyStructure,
      companyOwnership: companyOwnership,
      ownerDetail: ownerDetails,
      annualSales: annualSales,
      naicsCode: naicsCode,
    };

    if (
      legalCompanyStructure?.length < 1 ||
      legalCompanyStructure === null ||
      legalCompanyStructure === undefined ||
      companyOwnership?.length < 1 ||
      companyOwnership === null ||
      ownerDetails?.length < 1 ||
      ownerDetails === null ||
      annualSales?.length < 1 ||
      annualSales === null ||
      naicsCode?.length < 1 ||
      naicsCode === null
    ) {
      setCommoditiesData(data);
      setRequiredFields(t('modal.requiredFieldsComodities'));
      return setErrorModal(true);
    }

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(3);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const onFinishExperiance = (values: any) => {
    const { healthCareorRelevantExperience } = values;

    const data = {
      ...companyDetails,
      healthCare: healthCareorRelevantExperience,
      location: { countries: locationObj(locationState) },
    };
    if (
      healthCareorRelevantExperience === null ||
      healthCareorRelevantExperience?.length < 1
    ) {
      setBusinessFieldsData(data);
      setRequiredFields(t('modal.requiredFieldsBussiness'));
      return setErrorModal(true);
    }

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(5);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const onFinishDiversity = (values: any) => {
    const {
      ownerGender,
      diversityClassificationDetails,
      ownerEthnicityClassification,
    } = values;

    const data = {
      ...companyDetails,
      ownerGender: ownerGender,
      ownerEthnicity: ownerEthnicityClassification,
      sdi: diversity,
      location: { countries: locationObj(locationState) },
    };

    if (
      ownerGender?.length < 1 ||
      ownerGender === null ||
      diversityClassificationDetails?.length < 1 ||
      diversity?.length < 1 ||
      ownerEthnicityClassification === null
    ) {
      setGenderFieldsData(data);
      setRequiredFields(t('modal.requiredFieldsDiversity'));
      return setErrorModal(true);
    }

    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(4);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const onFinishCompanyContact = (values: any) => {
    const { contactEmail, phone, mobile, jobTitle, contactName } = values;

    const data = {
      ...companyDetails,
      contactName: contactName,
      contactTitle: jobTitle,
      contactPhone: phone,
      contactMobile: mobile,
      contactEmail: contactEmail,
      location: { countries: locationObj(locationState) },
    };
    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setTimeout(async () => {
            setActive(3);
            setCompanyDetails(data);
          }, 1000);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const OnboardingTabs: (
    panelStyle: CSSProperties
  ) => CollapseProps['items'] = (panelStyle) => {
    let arr: string[] = [];
    Object.keys(companyDetails).forEach((value: any) => {
      switch (value) {
        case 'name':
          arr.push('1');
          break;
        case 'contactName':
          arr.push('2');
          break;
        default:
          break;
      }
    });

    return [
      {
        key: '1',
        label: t('onboarding.companyDetails'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />
            <CompanyDetailsTab
              initialValues={initialValues}
              onFinishCompanyDetails={onFinishCompanyDetails}
              setSelectedService={setSelectedService}
              locationState={locationState}
              setLocationState={setLocationState}
              selectedService={selectedService}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('1', arr),
      },
      {
        key: '2',
        label: t('onboarding.authorizedContactDetails'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />
            <CompanyContactTab
              initialValues={initialValues}
              onFinishCompanyContact={onFinishCompanyContact}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('2', arr),
      },
      {
        key: '3',
        label: t('onboarding.attachment'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />

            <AttachmentTab
              initialValues={initialValues}
              uploudedFiles={uploudedFiles}
              onFinishCompanyAttachments={setUploadedFiles}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('3', arr),
      },
    ];
  };
  const OnboardingTabsSupplier: (
    panelStyle: CSSProperties
  ) => CollapseProps['items'] = (panelStyle) => {
    let arr: string[] = [];
    Object.keys(companyDetails).forEach((value: any) => {
      switch (value) {
        case 'name':
          arr.push('1');
          break;
        case 'contactName':
          arr.push('2');
          break;
        case 'ownerGender':
          arr.push('3');
          break;
        case 'healthCare':
          arr.push('4');
          break;
        case 'contactName':
          arr.push('2');
          break;
        default:
          break;
      }
    });
    return [
      {
        key: '1',
        label: t('onboarding.companyInformation'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />
            <OnboardingGeneralTab
              initialValues={initialValues}
              setSelectedService={setSelectedService}
              selectedService={selectedService}
              locationState={locationState}
              setLocationState={setLocationState}
              onFinishGeneral={onFinishGeneral}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('1', arr),
      },
      {
        key: '2',
        label: t('onboarding.contactInformation'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />
            <OnboardingCommoditiesTab
              initialValues={initialValues}
              onFinishCommodities={onFinishCommodities}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('2', arr),
      },
      {
        key: '3',
        label: t('onboarding.diversity'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />
            <OnboardingDiversityTab
              initialValues={initialValues}
              setDiversity={setDiversity}
              diversity={diversity}
              onFinishDiversity={onFinishDiversity}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('3', arr),
      },
      {
        key: '4',
        label: t('onboarding.bussinessExperiance'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />

            <OnboardingBussinessExperiance
              initialValues={initialValues}
              onFinishExperiance={onFinishExperiance}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('4', arr),
      },
      {
        key: '5',
        label: t('onboarding.extentedCompanyProfileDocuments'),
        children: (
          <div className="px-2">
            <Divider className={styles.divider} />

            <AttachmentTab
              state={location.state}
              initialValues={initialValues}
              uploudedFiles={uploudedFiles}
              onFinishCompanyAttachments={setUploadedFiles}
            />
          </div>
        ),
        style: panelStyle,
        extra: extras('5', arr),
      },
    ];
  };
  const panelStyles: React.CSSProperties = {
    marginBottom: '0.7rem',
    background: Colors.background,
    borderRadius: '0.4rem',
    border: 'none',
    fontSize: '0.87rem',
    fontFamily: 'Poppins',
    fontWeight: '600',
    lineHeight: '1.5rem',
    padding: '1rem 0rem 0.7rem 0rem',
    fontStyle: 'normal',
    color: Colors.textColor,
  };

  const handleLogout = () => {
    dispatch(
      RequestAuthAction.Logout({
        cbSuccess: () => {
          setTimeout(() => {
            navigate(ROUTES.LOGIN);
            localStorage.remove('verfiedUser');
            dispatch(clearOrganization());
            setSelectedService([]);
            setDiversity([]);
          }, 500);
        },
      })
    );
  };

  useEffect(() => {
    if (location?.state?.verified && user?.type === ROLES.BUYER) {
      setActive(4);
    } else if (location?.state?.verified && user?.type === ROLES.SUPPLIER) {
      setActive(6);
      setCurrentTab(t('onboarding.approval'));
    }
  }, [isVerified]);

  useEffect(() => {
    (location?.state?.type === ROLES.BUYER
      ? tableButtons
      : tableButtonsSupplier
    )?.map((i, index) => {
      if (active === index + 1) {
        setCurrentTab(i.title);
      }
    });
  }, [active]);

  const handleHeading = () => {
    if (location.state?.type === ROLES.SUPPLIER) {
      return t('onboarding.headingSupplier');
    }
    if (location.state?.type === ROLES.BUYER) {
      return t('onboarding.headingBuyer');
    }

    return t('onboarding.welcome');
  };

  useLayoutEffect(() => {
    // for temp use will update after backend sends verfied in orginizations api
    localStorage.fetch('verfiedUser').then((res: any) => {
      if (res && res == location.state?.id) {
        setCurrentTab(t('onboarding.approval'));

        if (user?.type === ROLES.BUYER) {
          setActive(4);
        } else if (user === ROLES.SUPPLIER) {
          setActive(6);
        }
      }
    });
  }, []);

  const uploudData = (data: any, number: number) => {
    dispatch(
      RequestAppAction.postOrganization({
        id: userId,
        data: data,
        cbSuccess: () => {
          setCompanyDetails(data);
          setActive(number);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  return (
    <div className="container-fluid  bg-background h-100">
      <NavBar />
      <Spin className="h-100" spinning={isLoadingGet || isLoading}>
        <div className="h-100">
          <div className="px-4 row d-flex justify-content-start align-items-center">
            <div className="col-auto">
              <div className="row py-2">
                <div className="col-auto mt-1 d-flex align-items-center ">
                  <Text className={styles.heading}>
                    {handleHeading()}
                    <RightArrow />
                  </Text>
                </div>
              </div>
            </div>
            <div className="col-auto justify-content-around mt-2 d-flex">
              <TableButtons
                currentTab={currentTab}
                disable={currentTab === t('onboarding.approval')}
                data={
                  location?.state?.type === ROLES?.BUYER
                    ? tableButtons
                    : tableButtonsSupplier
                }
              />
            </div>
          </div>
          <div>
            <Modal
              destroyOnClose
              footer={false}
              open={errorModal}
              title={t('modal.warning')}
              onCancel={() => {
                setRequiredFields('');
                setErrorModal(false);
              }}
            >
              <Text className={styles.error_Fields}>
                {requiredFields}{' '}
                <Text className={styles.desc}>{t('modal.certainBuyers')} </Text>
              </Text>

              <div className="w-100 d-flex align-items-center mt-3 justify-content-end">
                <div className="me-2">
                  <Button
                    title="Cancel"
                    onBtnClick={() => {
                      setRequiredFields('');
                      setErrorModal(false);
                    }}
                    btnClass="white_btn"
                  />
                </div>
                <Button
                  title="Continue"
                  onBtnClick={() => {
                    if (requiredFields.includes('Legal Company Structure')) {
                      uploudData(commoditiesData, 3);
                    }

                    if (requiredFields.includes('Owner Gender')) {
                      uploudData(genderFieldsData, 4);
                    }

                    if (
                      requiredFields.includes(
                        'Health care or relevant experience'
                      )
                    ) {
                      uploudData(bussinessFieldsData, 5);
                    }
                    setRequiredFields('');
                    setErrorModal(false);
                  }}
                  btnClass="filled_btn"
                />
              </div>
            </Modal>
            {currentTab !== t('onboarding.approval') ? (
              <div
                style={{
                  maxHeight: window.innerHeight - 220,
                  overflowY: 'auto',
                }}
                className="mx-4 my-2 bg-light rounded-3 pt-3 d-flex"
              >
                <div className="w-100 px-3">
                  <Collapse
                    bordered={false}
                    size="small"
                    onChange={(e) => {
                      const buyerSteps: StepChecker = {
                        '1': () => true,
                        '2': () =>
                          companyDetails?.hasOwnProperty('name') ?? false,
                        '3': () =>
                          companyDetails?.hasOwnProperty('contactTitle') ??
                          false,
                      };

                      const otherSteps: StepChecker = {
                        ...buyerSteps,
                        '4': () =>
                          companyDetails?.hasOwnProperty('ownerGender') ??
                          false,
                        '5': () =>
                          companyDetails?.hasOwnProperty('healthCare') ?? false,
                      };

                      const steps =
                        ROLES.BUYER === location?.state?.type
                          ? buyerSteps
                          : otherSteps;

                      if (steps[e[0]] && steps[e[0]]()) {
                        setActive(parseInt(e[0]));
                      }
                    }}
                    expandIcon={() => <></>}
                    activeKey={active}
                    accordion
                    className={styles.collapse}
                    items={
                      location?.state?.type === ROLES.BUYER
                        ? OnboardingTabs(panelStyles)
                        : OnboardingTabsSupplier(panelStyles)
                    }
                  />
                </div>
              </div>
            ) : (
              <div
                style={{ height: '45rem' }}
                className="mx-4 my-2 bg-light rounded-3 pt-4  d-flex"
              >
                <div className="w-100 h-100 p-2">
                  <div className="d-flex flex-column h-100 w-100 justify-content-center align-items-center">
                    <div>
                      <img
                        className={styles.approval_image}
                        src={require('../../../assets/images/approval.gif')}
                      />
                    </div>
                    <div className="col-auto d-flex flex-column justify-content-center align-items-center">
                      <Text className={styles.pending_approval}>
                        {t('onboarding.pendingApproval')}
                      </Text>
                      <Text className={styles.approval_desc}>
                        {t('onboarding.pendingAprrovalDesc')}
                      </Text>
                    </div>
                    <div className="col-auto mt-3">
                      <Button
                        onBtnClick={handleLogout}
                        title={t('onboarding.returnToLogin')}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Spin>
    </div>
  );
};

export default Onboarding;
