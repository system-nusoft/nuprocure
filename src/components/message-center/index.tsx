import { MessageOutlined } from '@ant-design/icons';
import { Form, Input, Spin, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import Table, { TableProps } from 'antd/es/table';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'src/assets/svg';
import Button from 'src/components/button';
import { PAGINATION } from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { ConversationsObject, UserOrNull } from 'src/constants/types';
import { options } from 'src/services/helper-functions';
import { chatMessagesData } from 'src/store/selectors/features/chat';
import {
  conversationsData,
  getConversationId,
  getSocketResponse,
} from 'src/store/selectors/features/conversations';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import Person from '../../assets/images/person.png';
import LinearChatButtons from '../linear-chat-buttons';
import { DisplayNotification } from '../notification/notification';
import styles from './messageCenter.module.scss';

const { Text } = Typography;

interface DataType {
  key: string;
  customer: string;
  facility: string;
  lastUpdated: string;
}


let conversationId: string;
let list: ConversationsObject[];
let selectedConversation: ConversationsObject | null;

type query = {
  page: number;
  limit: number;
  search?: string | null;
};

export const MessageCenter = () => {
  const { t } = useTranslation();
  const conversations: any = useSelector(conversationsData);
  const [messages, setMessages] = useState<any>([]);
  const [conversationsList, setConversationsList] = useState<
  ConversationsObject[] | []
  >([]);
  const user: UserOrNull = useSelector(getLoginData);
  const [form] = useForm();
  const chatMessages: any = useSelector(chatMessagesData);
  const [pagination, setPagination] = useState(PAGINATION);
  const [listPagination, setListPagination] = useState(PAGINATION);
  const conversationDetails: any = useSelector(getConversationId);
  const [listScrollFetch, setListScrollFetch] = useState(false);
  const listScrollRef: any = useRef<HTMLDivElement>(null);
  const [scrollFetch, setScrollFetch] = useState(false);
  const dispatch = useDispatch();
  const messageRef = useRef<HTMLDivElement>(null);
  const initialData: any = useSelector(getLoggedUserData);
  const [currentChatTab, setCurrentChatTab] = useState<any>(null);
  const [chatUserDetails, setChatUserDetails] = useState<any>(null);
  const [initialConversation, setInitialConversation] =
  useState<ConversationsObject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchInput, setSearchInput] = useState<string | null>(null);
  const socketRes: any = useSelector(getSocketResponse);
  
  const columns: TableProps<DataType>['columns'] = [
    {
      title: t('tableColumns.customer'),
      dataIndex: 'name',
      key: 'name',
      width: 400,
      render: (text) => (
        <span>
          <Text>{text || '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.facility'),
      dataIndex: 'organizationName',
      key: 'organizationName',
      width: 400,
      render: (text) => (
        <span>
          <Text>{text || '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.lastUpdated'),
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
      width: 400,
      render: (text) => (
        <span>
          <Text>{text || '-'}</Text>
        </span>
      ),
    },
  ];

  const onFinish = (val: { textMessage: string }) => {
    if (val?.textMessage?.length > 0) {
      if (conversationDetails?.conversationId?.id) {
        dispatch(
          RequestAppAction.sendMessageRequuest({
            userId: user?.id,
            conversationId: conversationDetails?.conversationId?.id,
            content: val.textMessage,
            cbSuccess: (res: { data: { content: string } }) => {
              form.resetFields();
              setMessages((pre: any) => [res?.data, ...pre]);
              if (messageRef.current) {
                messageRef.current.scrollTop = 0;
              }
            },
          })
        );
      }
    }
  };

  useEffect(() => {
    setInitialConversation(conversationDetails?.conversationId);
  }, []);

  useEffect(() => {
    if (conversationDetails?.conversationId) {
      dispatch(
        RequestAppAction.fetchChatMessages({
          conversationId: conversationDetails?.conversationId?.id,
          userId: user?.id,
          query: pagination,
          cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
            dispatch(
              RequestAppAction.fetchConversation({
                id: user?.id,
                query: PAGINATION,
                cbSuccess: (res: {
                  data: {
                    items: ConversationsObject[];
                  };
                }) => {
                  if (!initialConversation) {
                    setInitialConversation(res?.data?.items[0]);
                  }
                  setIsLoading(false);
                  if (
                    res.data?.items?.some(
                      (i: { id: string }) =>
                        i?.id === conversationDetails?.conversationId?.id
                    )
                  ) {
                    const responseData = res.data?.items?.filter(
                      (i: { id: string }) =>
                        i?.id !== conversationDetails?.conversationId?.id
                    );
                    setConversationsList([
                      { ...conversationDetails?.conversationId },
                      ...responseData,
                    ]);
                  } else {
                    if (res.data?.items?.length > 0) {
                      setConversationsList([
                        conversationDetails?.conversationId,
                        ...res.data?.items,
                      ]);
                    }
                  }
                },
              })
            );

            const reversedArr = [...res?.data?.items];
            setIsLoading(false);
            setMessages(reversedArr);
          },
        })
      );
    }
    if (
      Array.isArray(conversations?.items) &&
      conversations?.items?.length > 0
    ) {
      if (
        conversations?.items?.some(
          (i: { id: string }) =>
            i?.id === conversationDetails?.conversationId?.id
        )
      ) {
        const responseData = conversations?.items?.filter(
          (i: { id: string }) =>
            i?.id !== conversationDetails?.conversationId?.id
        );
        setConversationsList([
          { ...conversationDetails?.conversationId },
          ...responseData,
        ]);
      } else {
        if (conversations?.items?.length > 0) {
          setConversationsList([
            conversationDetails?.conversationId,
            ...conversations?.items,
          ]);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (conversations && conversations?.items?.length > 0) {
      setCurrentChatTab(conversationDetails?.conversationId?.id);
    }

    if (conversations && conversations?.items?.length === 0) {
      setIsLoading(false);
    }
  }, [conversations]);

  useEffect(() => {
    if (Array.isArray(conversationsList) && conversationsList?.length > 0) {
      const details = conversationsList?.filter(
        (i: any) => i?.id === conversationDetails?.conversationId?.id
      );
      if (details?.length > 0) {
        const arr: {
          organizationName: string;
          name: string;
          lastUpdated?: string;
        } = {
          organizationName: details[0]?.user[0]?.organizationName,
          name: details[0]?.user[0]?.name,
        };
        if (messages?.length > 0) {
          arr['lastUpdated'] = new Date(
            messages[0]?.updatedAt
          ).toLocaleTimeString('en-US', options);
        }

        setChatUserDetails([arr]);
      }
    }
  }, [messages]);

  // Chat messages Scroll functions

  useEffect(() => {
    if (scrollFetch) {
      const handleRequest = setTimeout(() => {
        const query: query = {
          page: pagination.page + 1,
          limit: limit,
        };

        if (searchInput && searchInput?.length > 0) {
          query['search'] = searchInput;
        }
        dispatch(
          RequestAppAction.fetchChatMessages({
            conversationId: conversationDetails?.conversationId?.id,
            userId: user?.id,
            query: query,
            cbSuccess: (res: { data: { items: any } }) => {
              setScrollFetch(false);
              setPagination((pre: any) => ({
                ...pre,
                page: pagination.page + 1,
              }));
              const reversedArr = [...res?.data?.items];
              setMessages((pre: any[]) => [...pre, ...reversedArr]);
            },
          })
        );
      }, 800);

      return () => {
        clearTimeout(handleRequest);
      };
    }
  }, [scrollFetch]);

  const onScroll = () => {
    if (messageRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messageRef.current;
      const isNearTop = clientHeight - scrollHeight;

      if (-scrollTop + 10 > -isNearTop) {
        if (pagination.page < chatMessages?.meta?.totalPages) {
          setScrollFetch(true);
        }
      }
    }
  };

  useEffect(() => {
    const listInnerElement = messageRef?.current;

    if (listInnerElement) {
      listInnerElement.addEventListener('scroll', onScroll);

      return () => {
        listInnerElement.removeEventListener('scroll', onScroll);
      };
    }
  }, [
    chatMessages?.meta?.totalPages,
    pagination.page,
    conversationDetails?.conversationId?.id,
  ]);

  // Conversations list Scroll functions

  useEffect(() => {
    if (listScrollFetch) {
      const handleRequest = setTimeout(() => {
        const query: query = {
          page: listPagination.page + 1,
          limit: limit,
        };
        if (searchInput && searchInput?.length > 0) {
          query['search'] = searchInput;
        }
        dispatch(
          RequestAppAction.fetchConversation({
            id: user?.id,
            query: query,
            cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
              const preData = [...conversationsList];
              let responseData: any = [];
              if (
                conversationsList?.some(
                  (i) => i.id === conversationDetails?.conversationId?.id
                )
              ) {
                responseData = res?.data?.items?.filter(
                  (i) => i?.id !== conversationDetails?.conversationId?.id
                );
              } else {
                responseData = res?.data?.items;
              }
              setConversationsList([...preData, ...responseData]);
              setListScrollFetch(false);
              setListPagination((pre: any) => ({
                ...pre,
                page: listPagination.page + 1,
              }));
            },
            cbFailure: (e: string) => {
              DisplayNotification({
                message: e,
                type: 'error',
              });
            },
          })
        );
      }, 800);

      return () => {
        clearTimeout(handleRequest);
      };
    }
  }, [listScrollFetch]);

  const onScrollList = () => {
    if (messageRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listScrollRef.current;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;

      if (isNearBottom) {
        if (listPagination.page < conversations?.meta?.totalPages) {
          setListScrollFetch(true);
        }
      }
    }
  };

  useEffect(() => {
    const listInnerElement = listScrollRef?.current;

    if (listInnerElement) {
      listInnerElement.addEventListener('scroll', onScrollList);

      return () => {
        listInnerElement.removeEventListener('scroll', onScrollList);
      };
    }
  }, [
    conversations?.meta?.totalPages,
    listPagination.page,
    conversationDetails?.conversationId?.id,
  ]);

  // Socket Funtionality

  conversationId = conversationDetails?.conversationId?.id;
  list = conversationsList;
  selectedConversation = initialConversation;
  useEffect(() => {
    if (socketRes?.conversationId === conversationId) {
      const query: query = {
        page: 1,
        limit: limit,
      };
      if (searchInput && searchInput?.length > 0) {
        query['search'] = searchInput;
      }
      dispatch(
        RequestAppAction.fetchChatMessages({
          conversationId: socketRes?.conversationId,
          userId: user?.id,
          query: query,
          cbSuccess: (res: { data: { items: any } }) => {
            setScrollFetch(false);
            setPagination(PAGINATION);
            const reversedArr = [...res?.data?.items];
            setMessages(reversedArr);
            const query: query = {
              page: 1,
              limit: limit,
            };
            if (searchInput && searchInput?.length > 0) {
              query['search'] = searchInput;
            }

            dispatch(
              RequestAppAction.fetchConversation({
                id: user?.id,
                query: query,
                cbSuccess: (res: {
                  data: { items: ConversationsObject[] };
                }) => {
                  setIsLoading(false);
                  setConversationsList(res?.data?.items);
                  setTimeout(() => {
                    setListPagination(PAGINATION);
                    setListScrollFetch(false);
                  }, 100);
                },
              })
            );
          },
        })
      );
    } else if (
      socketRes?.userId?.includes(user?.id) ||
      socketRes?.senderId === user?.id
    ) {
      const query: query = {
        page: 1,
        limit: limit,
      };
      if (searchInput && searchInput?.length > 0) {
        query['search'] = searchInput;
      }

      dispatch(
        RequestAppAction.fetchConversation({
          id: user?.id,
          query: query,

          cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
            setIsLoading(false);
            setConversationsList(res?.data?.items);
            setTimeout(() => {
              setListPagination(PAGINATION);
              setListScrollFetch(false);
            }, 100);
          },
        })
      );
    }
  }, [socketRes]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.shiftKey) {
      return;
    } else if (e.key === 'Enter') {
      const value = {
        textMessage: form.getFieldValue('textMessage'),
      };
      onFinish(value);
      e.preventDefault();
    }
  };

  const fetchConversationList = () => {
    const query: query = {
      page: PAGINATION.page,
      limit: limit,
    };
    dispatch(
      RequestAppAction.fetchConversation({
        id: user?.id,
        query: query,

        cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
          setConversationsList(res?.data?.items);
          if (res?.data?.items?.length > 0) {
            fetchMessages(res?.data?.items[0]);
          } else {
            dispatch(setConversationId(null));
          }
        },
      })
    );
  };

  useEffect(() => {
    const query: query = {
      page: pagination?.page,
      limit: limit,
    };
    const debounce = setTimeout(() => {
      if (searchInput !== null && searchInput?.length > 0) {
        query['search'] = searchInput;
        dispatch(
          RequestAppAction.fetchConversation({
            id: user?.id,
            query: query,

            cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
              setConversationsList(res?.data?.items);
            },
          })
        );
      } else if (typeof searchInput === 'string') {
        dispatch(
          RequestAppAction.fetchConversation({
            id: user?.id,
            query: query,

            cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
              setConversationsList(res?.data?.items);
            },
          })
        );
      }
    }, 1000);

    return () => {
      clearTimeout(debounce);
    };
  }, [searchInput]);

  const fetchMessages = (i: { id: string }) => {
    const query = {
      page: 1,
      limit: limit,
    };
    dispatch(setConversationId({ conversationId: i }));
    setIsLoading(true);
    dispatch(
      RequestAppAction.fetchChatMessages({
        conversationId: i?.id,
        userId: user?.id,
        query: query,
        cbSuccess: (res: { data: { items: any } }) => {
          setIsLoading(false);
          if (messageRef.current) {
            messageRef.current.scrollTop = 0;
          }
          setPagination(PAGINATION);
          setScrollFetch(false);
          setMessages(res?.data?.items);
          form.resetFields();
          setCurrentChatTab(i?.id);
        },
        cbFailure: () => {
          setIsLoading(false);
        },
      })
    );
  };

  const onClickChat = (i: { id: string }) => {
    const query = {
      page: 1,
      limit: limit,
    };

    dispatch(setConversationId({ conversationId: i }));
    setIsLoading(true);
    dispatch(
      RequestAppAction.fetchChatMessages({
        conversationId: i?.id,
        userId: user?.id,
        query: query,
        cbSuccess: (res: { data: { items: any } }) => {
          setIsLoading(false);
          if (messageRef.current) {
            messageRef.current.scrollTop = 0;
          }
          setPagination(PAGINATION);
          setScrollFetch(false);
          setMessages(res?.data?.items);

          const queryConversation: query = {
            limit: 10,
            page: 1,
          };

          if (searchInput && searchInput?.length > 0) {
            queryConversation['search'] = searchInput;
          }

          dispatch(
            RequestAppAction.fetchConversation({
              id: user?.id,
              query: query,
              cbSuccess: (res: { data: { items: ConversationsObject[] } }) => {
                const arr = res?.data?.items?.filter(
                  (item) => item?.id === i?.id
                );
                if (arr?.length > 0) {
                  const updatedItems = conversationsList.map((item) => {
                    if (item.id === i?.id) {
                      return {
                        ...item,
                        messageCount: arr[0]?.messageCount,
                      };
                    } else {
                      return item;
                    }
                  });
                  setConversationsList(updatedItems);
                }

                setIsLoading(false);
              },
            })
          );
        },
        cbFailure: () => {
          setIsLoading(false);
        },
      })
    );
  };

  const handleImage = (item: { sender: { id: number } }) => {
    if (item?.sender?.id === user?.id) {
      if (initialData?.picture) {
        return (
          <img
            style={{
              objectFit: 'cover',
              borderRadius: '2rem',
              height: '2rem',
              width: '2rem',
            }}
            src={initialData?.picture}
          />
        );
      } else {
        return <img src={Person} />;
      }
    } else {
      const selectedUserImage =
        conversationDetails?.conversationId?.user[0]?.picture;

      if (selectedUserImage) {
        return (
          <img
            style={{
              objectFit: 'cover',
              borderRadius: '2rem',
              height: '2rem',
              width: '2rem',
            }}
            src={selectedUserImage}
          />
        );
      } else {
        return <img src={Person} />;
      }
    }
  };

  return (
    <div className="mt-4 h-100">
      <div className="bg-light pt-4 d-flex flex-column  rounded-2 ">
        <div className="row px-3">
          <div className="col-2 pb-5 d-flex flex-column">
            <div className="bg-background rounded-2 px-3 py-3">
              <div className="row d-flex">
                <div className="col-12">
                  <Input
                    prefix={<Search />}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                    }}
                    placeholder={t('fields.search')}
                  />
                </div>
              </div>

              <div
                ref={listScrollRef}
                className="row overflow-y-auto overflow-x-hidden"
                style={{
                  height: '29.5rem',
                }}
              >
                <div>
                  {conversationsList?.length > 0 &&
                    conversationsList?.map((i: any) => (
                      <LinearChatButtons
                        key={i?.id}
                        index={i?.id}
                        count={i?.messageCount}
                        currentTab={currentChatTab}
                        fetchData={fetchConversationList}
                        onPress={() => {
                          onClickChat(i);
                        }}
                        title={`${i.user[0]?.name +
                          (i?.user[0]?.organizationName
                            ? `, ${i?.user[0]?.organizationName}`
                            : '')
                          }`}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-10 mb-5 ">
            {!conversationDetails?.conversationId ? (
              <div className="d-flex h-100 flex-column align-items-center justify-content-center">
                <MessageOutlined className={styles.message_icon} />
                <Text className={styles.select_conversation_heading}>
                  {t('common.selectConversation')}
                </Text>
              </div>
            ) : (
              <Spin spinning={isLoading}>
                <Table
                  rowKey={'lastUpdated'}
                  size="small"
                  columns={columns}
                  dataSource={chatUserDetails ?? []}
                  pagination={false}
                />

                <div
                  ref={messageRef}
                  style={{
                    display: 'flex',
                    height: '24rem',
                    flexDirection: 'column-reverse',
                  }}
                  className={`border rounded px-2 pb-2 mt-2 overflow-y-auto overflow-x-hidden`}
                >
                  {messages?.length > 0 ? (
                    messages?.map((item: any, index: number) => (
                      <div
                        key={index}
                        className={
                          item?.sender?.id !== user?.id
                            ? 'row mt-4'
                            : 'row mt-4 flex-row-reverse'
                        }
                      >
                        <div className="col-3">
                          <div
                            className={
                              item?.sender?.id !== user?.id
                                ? 'row'
                                : 'row flex-row-reverse'
                            }
                          >
                            <div className="col-2 d-flex justify-content-center align-items-center">
                              <div className={styles.circle}>
                                {handleImage(item)}
                              </div>
                            </div>
                            <div className="col-10">
                              <div
                                className={
                                  item?.sender?.id !== user?.id
                                    ? 'w-100 h-auto border rounded p-2'
                                    : 'w-100 h-auto border rounded p-2 bg-background'
                                }
                              >
                                <div className="row">
                                  <Text className={styles.chatBox_heading}>
                                    {item?.sender?.name}
                                  </Text>
                                </div>
                                <div className="row">
                                  <Text className={styles.chatBox_text}>
                                    {item?.content}
                                  </Text>
                                </div>
                                <div className="row">
                                  <Text className={styles.chatBox_timeDate}>
                                    {new Date(
                                      item?.updatedAt
                                    ).toLocaleTimeString('en-US', options)}
                                  </Text>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="d-flex  h-100 align-items-center justify-content-center">
                      <Text className={styles.start_conversation_text}>
                        {t('common.startMessage')}
                      </Text>
                    </div>
                  )}
                </div>

                <Form form={form} onFinish={onFinish} name="message">
                  <div className="row d-flex justify-content-center me-4 mt-2 align-items-center">
                    <div className="col-10">
                      <Form.Item name={'textMessage'} className="m-0">
                        <Input.TextArea
                          onPressEnter={handleKeyPress}
                          style={{ resize: 'none' }}
                          placeholder={t('fields.yourMsg')}
                        />
                      </Form.Item>
                    </div>
                    <div className="col-2">
                      <Button
                        buttonType="submit"
                        title={t('buttons.send')}
                        btnClass="full_btn"
                      />
                    </div>
                  </div>
                </Form>
              </Spin>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
