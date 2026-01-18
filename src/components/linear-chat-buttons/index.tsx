import styles from './linearChatButtons.module.scss';

import { Modal, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { CloseCircle } from 'src/assets/svg';
import { hideChatStateLoading } from 'src/store/selectors/features/hideChat';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import RequestAppAction from 'src/store/slices/appActions';
import { DisplayNotification } from '../notification/notification';

const { Text } = Typography;

interface tableButtons {
  title: string;
  onPress: () => void;
  currentTab: string;
  index: number;
  count?: number;
  fetchData?: () => void;
}

const LinearChatButtons = ({
  title,
  onPress,
  currentTab,
  index,
  count,
  fetchData,
}: tableButtons) => {
  const dispatch = useDispatch();
  const user: any = useSelector(getLoggedUserData);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | string | null>(null);
  const isLoading = useSelector(hideChatStateLoading);
  const { t } = useTranslation();

  const handleHideChat = (id: string | number | null) => {
    if (id)
      dispatch(
        RequestAppAction.hideChatRequest({
          id: user?.id,
          conversationId: id,
          data: { isHidden: true },
          cbFailure: (e) => {
            DisplayNotification({ type: 'error', message: e });
          },
          cbSuccess: () => {
            setSelectedId(null);
            fetchData && fetchData();
          },
        })
      );
  };

  useEffect(() => {
    if (selectedId) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [selectedId]);
  return (
    <div className="position-relative" key={index}>
      <Modal
        title={t('modal.warning')}
        open={open}
        zIndex={1111}
        okText={t('buttons.yes')}
        onOk={() => handleHideChat(selectedId)}
        confirmLoading={isLoading}
        onCancel={() => (setOpen(false), setSelectedId(null))}
      >
        <p>{t('modal.confirmRemove')}</p>
      </Modal>
      {count && count > 0 ? (
        <>
          <div
            className={`justify-content-center align-items-center  d-flex ${styles.notification_div}`}
          >
            <Text
              className={`text-align-center d-flex align-items-center justify-content-center ${styles.text_styles}`}
            >
              {count}
            </Text>
          </div>
        </>
      ) : (
        <></>
      )}

      <div
        onClick={onPress}
        className={`cursor_pointer d-flex align-items-center justify-content-between w-100 mt-3 ${currentTab === index?.toString() ? 'rounded-2 bg-tabSurface ' : ''
          }`}
      >
        <div className={'d-flex py-2 px-3 overflow-hidden'}>
          <Text
            className={
              currentTab === title ? styles.text : styles.non_active_text
            }
          >
            {title}
          </Text>
        </div>
        <div
          style={{ zIndex: 1 }}
          onClick={(e) => (e.stopPropagation(), setSelectedId(index))}
          className={'d-flex cursor_pointer'}
        >
          <CloseCircle />
        </div>
      </div>
    </div>
  );
};

export default LinearChatButtons;
