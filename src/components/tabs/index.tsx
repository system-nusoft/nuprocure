import { Typography } from 'antd';
import styles from './tabs.module.scss';

const { Text } = Typography;

interface buttonArray {
  title: string;
}

interface TabsProps {
  tabButtons: Array<buttonArray>;
  onChangeTab: any;
  currentTab: string;
}

const Tabs = ({ tabButtons, onChangeTab, currentTab }: TabsProps) => {
  return (
    <div className="row px-4 pt-3 align-items-center">
      {tabButtons.map((i, index) => (
        <div key={index} className="col-auto">
          <div
            onClick={() => {
              onChangeTab(i.title);
            }}
            className="cursor_pointer"
          >
            <div
              className={
                currentTab === i.title
                  ? 'bg-tabSurface d-flex p-2 rounded-2'
                  : 'd-flex p-2 rounded-2'
              }
            >
              <Text
                className={
                  currentTab === i.title
                    ? styles.top_btn_text_selected
                    : styles.top_btn_text_unselected
                }
              >
                {i.title}
              </Text>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Tabs;
