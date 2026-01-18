import { Form, Spin, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { CloseCircle, Show, Trash, UploadImage } from 'src/assets/svg';
import { getUploadPictureLoading } from 'src/store/selectors/features/uploadPicture';
import RequestAppAction from 'src/store/slices/appActions';
import { clearUploadPicture } from 'src/store/slices/features/uploadPicture';
import Colors from 'src/themes/colors';
import { DisplayNotification } from '../notification/notification';
import styles from './styles.module.scss';

const { Text } = Typography;

interface attachmentArr {
  fileUrl?: string;
  imageName: string;
  fileType: string;
}

interface Props {
  getAttachments: any;
  attachments: attachmentArr[];
  label?: string;
  proposal?: boolean;
}

export const ProductImage = ({
  getAttachments,
  attachments,
  label,
  proposal,
}: Props) => {
  const fileInputRef: any = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation();
  const [file, setFile] = useState<Array<string>>([]);
  const dispatch = useDispatch();
  const isLoading = useSelector(getUploadPictureLoading);

  function handleDragOver(e: any) {
    if ('preventDefault' in e) {
      e.stopPropagation();
      e.preventDefault();
    }
  }

  const onButtonClick = (e: any) => {
    handleDragOver(e);
    fileInputRef.current?.click();
  };

  function handleFileSelect(e: any) {
    handleDragOver(e);
    const files = e.target.files || e.dataTransfer.files;
    const fileList = Object.keys(files).map((i) => files[i]);

    if (fileList.length > 0) {
      setFile(fileList);
    }
  }

  const clear = () => {
    dispatch(clearUploadPicture());
  };

  const handleFileChange = (files: any) => {
    if (!files || files.length === 0) {
      return;
    }
    const formData = new FormData();
    for (const i of files) {
      formData.append('files', i, i.name);
    }
    dispatch(
      RequestAppAction.uploadPicture({
        data: formData,
        cbSuccess: (urlList: any) => {
          const arr: any = [...attachments];

          urlList?.data?.forEach((url: any) => {
            arr.push({
              fileUrl: url,
              imageName: url.split('com/')[1],
              fileType: url.split('.')[5],
            });
          });

          fileInputRef.current.value = '';
          getAttachments(arr);
          setFile([]);
        },
        cbFailure: (e: string) => {
          DisplayNotification({ type: 'error', message: e });
          fileInputRef.current.value = '';
        },
      })
    );
  };

  useEffect(() => {
    if (file.length > 0) {
      handleFileChange(file);
    }
  }, [file]);

  useEffect(() => {
    return () => clear();
  }, []);

  const removeImage = (num: number) => {
    getAttachments(attachments?.filter((_, index) => index !== num));
  };

  const imageUrlName = (str: string | undefined) => {
    if (str) {
      const halfName = str?.split('-').pop();
      if (halfName && halfName.length > 5) {
        return '...' + str?.substring(str?.length - 10);
      } else {
        return str;
      }
    }
    return '';
  };

  return (
    <div className="bg-background rounded-2 mx-4 p-3 pb-2 mb-4 mt-0 ">
      <input
        type="file"
        ref={fileInputRef}
        className={'d-none'}
        onChange={handleFileSelect}
        multiple
        accept=".jpg,.jpeg,.png,.gif,.bmp,.tiff,.tif,.webp,.ico,.heic,.pdf"
      />
      <Text className={styles.heading}>
        {label ? label : t('product.productImages')}
      </Text>
      <Spin spinning={isLoading}>
        <div className="m-2 p-4 border border-lightBorder rounded-1 d-flex justify-content-center align-items-center">
          <div className=" d-flex justify-content-center align-items-center">
            <Form.Item
              rules={[
                {
                  required:
                    Array.isArray(attachments) &&
                    attachments?.length < 1 &&
                    !proposal,
                  message: t('fields.imagesError'),
                },
              ]}
              name={'images'}
            >
              <div className="d-flex py-2 justify-content-center align-items-center">
                <Text className={styles.image_heading}>
                  {label ? label : t('product.productImages')}
                </Text>
              </div>
              <div
                onClick={onButtonClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragOver}
                onDrop={handleFileSelect}
                className="row d-flex align-items-center justify-content-center"
              >
                <div
                  className={`col-auto px-5 py-3 mt-2 rounded-1 cursor_pointer bg-greyLight ${styles.attachment_div} `}
                >
                  <div className="row">
                    <div className="col-auto ">
                      <div className="position-relative">
                        <UploadImage />
                        <Text className={styles.upload_image_text}>
                          {t('onboarding.jpg')}
                        </Text>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="d-flex mt-2 justify-content-start flex-column">
                        <Text className={styles.image_name_text}>
                          {t('image.uploadImages')}
                        </Text>
                        <Text className={styles.image_description}>
                          {t('image.dragAndDrop')}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={'d-none'}>
                  <div className="d-flex">
                    <Text className={styles.image_file_name}>
                      {t('product.imageName')}
                    </Text>
                    <div className="mt-2 ps-2 cursor_pointer">
                      <CloseCircle />
                    </div>
                  </div>
                </div>
              </div>
            </Form.Item>
          </div>
        </div>
        <div
          className="row  ms-2"
          style={{
            overflowX: 'auto',
            paddingBottom: '1rem',
          }}
        >
          {attachments &&
            attachments?.map((i, index: number) => (
              <div key={index} className="col-auto  m-1">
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
                          {imageUrlName(i?.imageName || i?.fileUrl)}
                        </Text>
                      </div>
                    </div>
                    <div className="ms-2">
                      <div className="mt-1 d-flex  cursor_pointer">
                        <div
                          onClick={() => {
                            window.open(i?.fileUrl, '_blank');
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
      </Spin>
    </div>
  );
};
