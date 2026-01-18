import styles from './styles.module.scss';
import AuthIllustration from '../../assets/images/AuthIllustration.png'

interface templateProps {
  children?: ReactNode;
}

const LoginAuthTemplate: React.FC<templateProps> = ({ children }) => {
  return (
    <div className='d-flex h-100 w-100 m-0 row'>
      <div
        className={`${styles.background} col-6 position-relative p-0 h-100`}
      >
        <div className="flex-column d-flex justify-content-center align-items-start h-100">
          <div style={{ zIndex: 1 }} className="col-auto ">
            {children}
          </div>
        </div>
      </div>
      <div className={`col-6 ${styles.auth_bg_image}`} />
    </div>
  );
};

export default LoginAuthTemplate;
