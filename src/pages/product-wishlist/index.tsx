import { FileSearchOutlined } from '@ant-design/icons';
import { Spin, Typography } from 'antd';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import DropDownSearch from 'src/components/dropdown-search';
import InputSearch from 'src/components/input-search';
import { DisplayNotification } from 'src/components/notification/notification';
import CategoryBox from 'src/components/product-category-card';
import TableButtons from 'src/components/table-button';
import { getCategoriesData } from 'src/store/selectors/features/getCategories';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import { getWistlistLoading } from 'src/store/selectors/features/wishlistSelector';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import styles from './wishlist-styles.module.scss';

const { Text } = Typography;
interface inputRef {
  clearSearch: () => void;
}

const ProductWishlist = () => {
  const { t } = useTranslation();
  const [currentTab, setCurrentTab] = useState(t('product.all'));
  const dispatch = useDispatch();
  const user: any = useSelector(getLoggedUserData);
  const [allData, setAllData] = useState<any>([]);
  const categoriesList: any = useSelector(getCategoriesData);
  const isLoading = useSelector(getWistlistLoading);
  const [data, setData] = useState<any>(null);
  const scrollRef: any = useRef(null);
  const inputRef = useRef<inputRef | null>(null);

  useLayoutEffect(() => {
    dispatch(RequestAppAction.getCategories());
  }, []);

  const fetchWishlist = (selected?: Boolean) => {
    dispatch(
      RequestAppAction.fetchWishlist({
        userId: user?.id,
        meta: selected ? { selected: true } : null,
        cbSuccess: (val) => {
          setData(val?.data);
          setAllData(val?.data);
        },
        cbFailure: (e: string) => {
          DisplayNotification({ type: 'error', message: e });
        },
      })
    );
  };

  const onChangeTab = (i: string) => {
    dispatch(
      RequestAppAction.fetchWishlist({
        userId: user?.id,
        meta: i !== t('product.all') ? { selected: true } : null,
        cbSuccess: (val) => {
          setData(val?.data);
          setAllData(val?.data);
          inputRef.current?.clearSearch();
          setCurrentTab(i);
        },
        cbFailure: (e: string) =>
          DisplayNotification({ type: 'error', message: e }),
      })
    );
  };
  const tabButtons = [
    {
      title: t('wishlist.all'),
      onPress: () => {
        onChangeTab(t('wishlist.all'));
      },
    },
    {
      title: t('wishlist.favorite'),
      onPress: () => {
        onChangeTab(t('wishlist.favorite'));
      },
    },
  ];

  const updateData = (id: string, selected: boolean) => {
    setAllData((prevData: any) =>
      prevData.map((item: any) => ({
        ...item,
        subCategory: item.subCategory.map((subItem: any) =>
          subItem.id === id
            ? { ...subItem, selected: selected ?? false }
            : subItem
        ),
      }))
    );
    setData((prevData: any) =>
      prevData.map((item: any) => ({
        ...item,
        subCategory: item.subCategory.map((subItem: any) =>
          subItem.id === id
            ? { ...subItem, selected: selected ?? false }
            : subItem
        ),
      }))
    );
  };

  const removeFavItem = (id: string) => {
    setAllData((prevData: any) =>
      prevData
        .map((item: any) => ({
          ...item,
          subCategory: item.subCategory.filter(
            (subItem: any) => subItem.id !== id
          ),
        }))
        .filter((item: any) => item.subCategory.length > 0)
    );
    setData((prevData: any) =>
      prevData
        .map((item: any) => ({
          ...item,
          subCategory: item.subCategory.filter(
            (subItem: any) => subItem.id !== id
          ),
        }))
        .filter((item: any) => item.subCategory.length > 0)
    );
  };

  const onRemoveFavorite = (id: string) => {
    dispatch(
      RequestAppAction.deleteWishlist({
        userId: user?.id,
        subCategory: id,
        cbSuccess: () => {
          if (currentTab === t('wishlist.all')) {
            updateData(id, false);
          } else {
            removeFavItem(id);
          }
        },
        cbFailure: (e: string) =>
          DisplayNotification({ type: 'error', message: e }),
      })
    );
  };

  const onChangeFavorite = (id: string) => {
    dispatch(
      RequestAppAction.postWishlist({
        userId: user?.id,
        subCategory: id,
        cbSuccess: () => {
          if (currentTab === t('wishlist.all')) {
            updateData(id, true);
          } else {
            fetchWishlist(true);
          }
        },
        cbFailure: (e: string) =>
          DisplayNotification({ type: 'error', message: e }),
      })
    );
  };

  useEffect(() => {
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const searchMethod = (value: string) => {
    type Item = {
      name: string;
      subCategory: { name: string }[];
    };

    const searchValue = value.toLowerCase();
    if (allData?.length > 0) {
      const filteredArr = allData
        .filter((item: Item) => {
          return (
            item.name.toLowerCase().includes(searchValue) ||
            item.subCategory.some((sub: { name: string }) =>
              sub.name.toLowerCase().includes(searchValue)
            )
          );
        })
        .map((item: Item) => {
          if (item.name.toLowerCase().includes(searchValue)) {
            return item;
          }
          const filteredSubCategories = item.subCategory.filter(
            (sub: { name: string }) =>
              sub.name.toLowerCase().includes(searchValue)
          );

          return {
            ...item,
            subCategory: filteredSubCategories,
          };
        });
      if (scrollRef.current) {
        scrollRef.current?.scrollTo(0, 0);
      }
      setData(filteredArr);
    }
  };

  const onSelectCategorySearch = (val: string) => {
    dispatch(
      RequestAppAction.fetchWishlist({
        userId: user?.id,
        meta:
          currentTab === t('wishlist.all')
            ? { category: val }
            : { selected: true, category: val },
        cbSuccess: (val) => {
          setData(val?.data);
          setAllData(val?.data);
        },
        cbFailure: (e: string) => {
          DisplayNotification({ type: 'error', message: e });
        },
      })
    );
  };

  return (
    <>
      <>
        <div className="w-100">
          <div className="d-flex flex-column mt-4 gap-2">
            <div className="row p-2">
              <div className="p-3 rounded-1 bg-light">
                <Spin spinning={isLoading}>
                  <div className="pb-4 d-flex justify-content-between gap-2">
                    <div className="d-flex gap-2">
                      <TableButtons
                        data={tabButtons}
                        currentTab={currentTab}
                        onPress={setCurrentTab}
                      />
                    </div>
                    <div className="d-flex justify-content-center align-items-center gap-3">
                      <div style={{ marginTop: '-1rem' }}>
                        <DropDownSearch
                          name="dropDownSearch"
                          data={categoriesList}
                          onSelect={onSelectCategorySearch}
                          placeholder={t('wishlist.filterCategory')}
                          currentTab={currentTab}
                          onClear={() => {
                            fetchWishlist(
                              currentTab === t('wishlist.all') ? false : true
                            );
                          }}
                        />
                      </div>
                      <div>
                        <InputSearch
                          ref={inputRef}
                          searchMethod={searchMethod}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row d-flex gap-2 justify-content-between">
                    <div className="col-12 mt-2">
                      <div
                        ref={scrollRef}
                        style={{
                          height: window.innerHeight - 310,
                          overflowY: 'auto',
                          overflowX: 'hidden',
                          paddingBottom: '1rem',
                        }}
                      >
                        {Array?.isArray(data) ? (
                          data?.length > 0 ? (
                            data?.map(
                              (i: {
                                name: string;
                                id: string;
                                subCategory: {
                                  id: string;
                                  name: string;
                                  selected: boolean;
                                }[];
                              }) => {
                                return (
                                  <div key={i?.id}>
                                    <>
                                      <div className="my-3">
                                        <Text
                                          className={`${styles.sub_category_heading} px-2 py-1 rounded-1`}
                                        >
                                          {i?.name}
                                        </Text>
                                      </div>
                                      <div className="row d-flex pt-3  g-3">
                                        {i?.subCategory?.map((e) => {
                                          return (
                                            <CategoryBox
                                              key={e.id}
                                              onClick={() => {
                                                if (!e?.selected) {
                                                  onChangeFavorite(e.id);
                                                } else {
                                                  onRemoveFavorite(e.id);
                                                }
                                              }}
                                              heading={e.name}
                                              selected={e?.selected ?? false}
                                            />
                                          );
                                        })}
                                      </div>
                                    </>
                                  </div>
                                );
                              }
                            )
                          ) : (
                            <div className="w-100 gap-2 d-flex flex-column justify-content-center align-items-center p-5">
                              <FileSearchOutlined
                                style={{
                                  color: Colors.disabledGrey,
                                  fontSize: '2rem',
                                }}
                              />
                              <Text className={styles.no_item_heading}>
                                {currentTab === t('wishlist.all')
                                  ? t('wishlist.noItemList')
                                  : t('wishlist.noItem')}
                              </Text>
                            </div>
                          )
                        ) : (
                          <></>
                        )}
                      </div>
                    </div>
                  </div>
                </Spin>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
};

export default ProductWishlist;
