import { Typography } from 'antd';
import { HeartFilled, MiniHeart } from 'src/assets/svg';
import Colors from 'src/themes/colors';
import styles from './category-box-styles.module.scss';

const { Text } = Typography;

interface props {
  heading: string;
  selected?: boolean;
  key?: string;
  onClick?: () => void;
}

const CategoryBox = ({ heading, selected, key, onClick }: props) => {
  return (
    <div key={key} className="col-2 my-2">
      <div
        className={`${styles.category_box} d-flex justify-content-between flex-column align-item-start`}
      >
        <div>
          <Text className={styles.heading}>{heading}</Text>
        </div>
        <div className="d-flex justify-content-end">
          <div
            onClick={onClick}
            className="bg-background cursor_pointer p-2 border border-border rounded-1"
          >
            {selected ? (
              <div>
                <HeartFilled fill={Colors.iconColor} />
              </div>
            ) : (
              <div>
                <MiniHeart />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryBox;
