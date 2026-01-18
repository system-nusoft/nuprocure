import { Spin, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { MdUploadFile, Show, Trash, UploadImage } from 'src/assets/svg';
import { ROLES } from 'src/constants/roles';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import { getUploadPictureLoading } from '../../store/selectors/features/uploadPicture';
import styles from './styles.module.scss';
import { DisplayNotification } from '../notification/notification';

const { Text } = Typography;

interface CompanyAttachmentProps {
  onFinishCompanyAttachments?: any;
  initialValues: any;
  uploudedFiles: Array<imageArrProps | null>;
  state?: { type: ROLES };
}

interface imageArrProps {
  imageUrl: string;
  imageName: string;
  fileType: string;
}

const AttachmentTab = ({
  onFinishCompanyAttachments,
  initialValues,
  uploudedFiles,
  state,
}: CompanyAttachmentProps) => {
  const fileInputRef: any = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation();
  const isLoading = useSelector(getUploadPictureLoading);

  const [file, setFile] = useState<Array<string>>([]);

  const setInitialValue = () => {
    onFinishCompanyAttachments(
      initialValues?.attachment?.map((i: { fileUrl: string }) => ({
        imageUrl: i,
        imageName: i?.fileUrl?.split('com/')[1],
        fileType: i?.fileUrl?.split('.')[5],
      }))
    );
  };

  useEffect(() => {
    if (initialValues?.attachment?.length > 0) {
      setInitialValue();
    }
  }, [initialValues]);

  const dispatch = useDispatch();

  const handleFileChange = (files: any) => {
    if (!files || files.length === 0) {
      return;
    }
    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file, file.name);
    }
    dispatch(
      RequestAppAction.uploadPicture({
        data: formData,
        cbSuccess: (urlList: any) => {
          const arr = [...uploudedFiles];
          fileInputRef.current.value = '';
          urlList?.data?.forEach((url: any) => {
            arr.push({
              imageUrl: url,
              imageName: url.split('com/')[1],
              fileType: url.split('.')[5],
            });
          });
          onFinishCompanyAttachments(arr);
          setFile([]);
        },
        cbFailure: (e: any) => {
          fileInputRef.current.value = '';
          DisplayNotification({ type: 'error', message: e });
        },
      })
    );
  };

  const onButtonClick = (e: any) => {
    handleDragOver(e);
    fileInputRef.current?.click();
  };

  function handleDragOver(e: any) {
    if ('preventDefault' in e) {
      e.stopPropagation();
      e.preventDefault();
    }
  }

  function handleFileSelect(e: any) {
    handleDragOver(e);
    const files = e.target.files || e.dataTransfer.files;
    const fileList = Object.keys(files).map((file) => files[file]);
    if (fileList.length > 0) {
      setFile(fileList);
    }
  }

  const removeImage = (index: number) => {
    const myArray = uploudedFiles;

    let newArray = [...myArray.slice(0, index), ...myArray.slice(index + 1)];
    onFinishCompanyAttachments(newArray);
  };

  useEffect(() => {
    if (file.length > 0) {
      handleFileChange(file);
    }
  }, [file]);

  return (
    <Spin spinning={isLoading}>
      <div className="w-100">
        <div className="w-100">
          <label className="w-100">
            <div
              className="w-100"
              onDragOver={handleDragOver}
              onDragLeave={handleDragOver}
              onDrop={handleFileSelect}
            >
              <div className={'p-2 d-flex  w-100'}>
                <div className="d-flex justify-content-center align-items-center w-100  p-4  flex-column">
                  <div>
                    <MdUploadFile />
                  </div>
                  <div className="pt-2 d-flex flex-column align-items-center justify-content-center">
                    <div>
                      <Text className={styles.text}>
                        {t('onboarding.dropAFile')}
                        {'  '}
                        <Text
                          onClick={onButtonClick}
                          className={styles.text_color}
                        >
                          {t('onboarding.select')}
                        </Text>{' '}
                        {t('onboarding.fromMenu')}
                      </Text>
                    </div>

                    {state?.type === ROLES.SUPPLIER ? (
                      <div className="d-flex pt-2 align-items-center justify-content-center">
                        <Text className={styles.light_text}>
                          {t('common.pleaseUpload')}{' '}
                          {t('common.capabilitySatement')},{' '}
                          {t('common.marketingMaterials')},{' '}
                          {t('common.flyersOrOtherDocuments')}
                        </Text>
                      </div>
                    ) : (
                      <></>
                    )}
                  </div>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  className={'d-none'}
                  onChange={handleFileSelect}
                  multiple
                />
              </div>
            </div>
          </label>
        </div>
        <div
          className="d-flex"
          style={{ overflowX: 'auto', paddingBottom: '1rem' }}
        >
          {uploudedFiles &&
            uploudedFiles.map((i: any, index: number) => (
              <div key={index} className="flex-row d-flex m-1">
                <div
                  style={{ width: '16rem' }}
                  className={` p-2 rounded-1 cursor_pointer bg-surface ${styles.attachment_div}`}
                >
                  <div className=" d-flex flex-row justify-content-between">
                    <div style={{ width: '4rem' }}>
                      <div className="position-relative">
                        <UploadImage />
                        <Text className={styles.upload_image_text}>
                          {i?.fileType?.toUpperCase()}
                        </Text>
                      </div>
                    </div>
                    <div>
                      <div className="d-flex">
                        <Text className={styles.image_file_name}>
                          {i?.imageName}
                        </Text>
                      </div>
                    </div>
                    <div className="ms-2">
                      <div className="mt-1 d-flex cursor_pointer">
                        <div
                          onClick={() => {
                            window.open(i?.imageUrl, '_blank');
                          }}
                          className="p-1 me-1 bg-light rounded-1"
                        >
                          <Show fill={Colors.textColor} />
                        </div>
                        <div
                          onClick={() => {
                            removeImage(index);
                          }}
                          className="p-1 bg-light rounded-1"
                        >
                          <Trash fill={Colors.iconColor} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </Spin>
  );
};

export default AttachmentTab;
