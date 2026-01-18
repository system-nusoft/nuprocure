import { Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import styles from './nav-card.module.scss';

const { Text } = Typography;

interface CardProps {
  heading: string;
  items: Array<any>;
}

const NavCard = ({ heading, items }: CardProps) => {
  const navigate = useNavigate();
  return (
    <div className="my-3">
      <div className="bg-light pb-3 rounded-2 w-100 px-4">
        <div className="py-3">
          <Text className={styles.box_heading}>{heading}</Text>
        </div>
        <div className="row d-flex">
          {items.map((i, index) => (
            <div
              key={index}
              onClick={() => {
                i?.navigation && !i?.disable && navigate(i.navigation);
              }}
              role="button"
              className="col-sm-auto pb-2 col-md-4 col-lg-3"
            >
              <div className={i.disable ? 'opacity-25' : 'opacity-100'}>
                <div className="flex-row d-flex w-100">
                  <div className="me-2 d-flex align-items-start">
                    <div className="d-flex bg-primary rounded-circle bg-surface p-2 mb-1">
                      {i.icon}
                    </div>
                  </div>
                  <div className="flex-column d-flex pt-0">
                    <Text className={styles.inner_heading}>{i.heading}</Text>
                    <Text className={styles.inner_text}>{i.text}</Text>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavCard;
