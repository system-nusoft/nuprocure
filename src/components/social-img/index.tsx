import styles from './img.module.scss';
interface props {
  src: string;
}

const SocialImg = ({ src }: props) => {
  return (
    <div className={styles.img_div}>
      <img className={styles.img_styles} src={src} />
    </div>
  );
};

export default SocialImg;
