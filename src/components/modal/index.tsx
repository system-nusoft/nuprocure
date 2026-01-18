import { Modal } from 'antd';
import { forwardRef, useImperativeHandle, useState } from 'react';
import styles from './styles.module.scss';

interface modalProps {
  title?: string;
  children?: ReactNode;
  okText?: string;
  className?: any;
  onClose?: () => void;
}

export const PhModal = forwardRef(
  ({ children, okText = 'OK', className, onClose }: modalProps, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const [modalTitle, setModalTitle] = useState('');

    useImperativeHandle(ref, () => ({
      openModal: (val?: string) => (
        setIsVisible(true), setModalTitle(val || '')
      ),
      closeModal: () => (
        setIsVisible(false), setModalTitle(''), onClose && onClose()
      ),
    }));

    return (
      <Modal
        title={modalTitle}
        centered
        destroyOnClose
        open={isVisible}
        className={`${className} ${styles.modal_div}`}
        //modal zIndex will not work if >=1000
        zIndex={1111}
        footer={false}
        okText={okText}
        onOk={() => setIsVisible(false)}
        onCancel={() => {
          setIsVisible(false);
          onClose && onClose();
        }}
      >
        {children}
      </Modal>
    );
  }
);
