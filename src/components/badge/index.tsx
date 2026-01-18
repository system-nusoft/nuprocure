import { Tooltip, Typography } from 'antd';
import { MULTI_DIVERSITY } from 'src/constants/status-types';
import Colors from 'src/themes/colors';
import styles from './styles.module.scss';
const { Text } = Typography;

interface badgeProps {
  type?: string;
  style: 'African_American' | any;
}

export const PhBadge = ({ type = '', style }: badgeProps) => {
  const text = type?.split(' ');
  const hasThirdWord = text.length > 2;

  const inputString: string = type;
  const words: string[] = inputString.split(' ');
  const firstTwoWords: string = words.slice(0, 2).join(' ');

  return (
    <div className="row d-flex align-items-start justify-content-start">
      <div
        className={`${styles.div} col-auto  d-flex align-items-center justify-content-center`}
      >
        <div className={`${styles[style]} px-2 py-1 rounded-1`}>
          <Tooltip
            title={hasThirdWord && style === 'serviceCategory' ? type : ''}
          >
            <Text
              className={styles.text_styles}
              style={{
                color:
                  style === MULTI_DIVERSITY.MULTI_DIVERSITY ||
                    style === 'serviceCategory'
                    ? Colors.white
                    : Colors.darkCharcoal,
              }}
            >
              {style === 'serviceCategory' && hasThirdWord
                ? firstTwoWords + '...'
                : type}
            </Text>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
