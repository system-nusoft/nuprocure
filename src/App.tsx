import { ConfigProvider } from 'antd';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { PersistGate } from 'redux-persist/integration/react';
import { ErrorScreen } from './components/error-screen';
import i18n from './i18n';
import './index.scss';
import { reportWebVitals } from './reportWebVitals';
import Router from './routes';
import reduxStore from './store';
import Colors from './themes/colors';
export const { store, persistor } = reduxStore();

export const App = () => (
  <React.StrictMode>
    <ErrorBoundary FallbackComponent={ErrorScreen}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <I18nextProvider i18n={i18n}>
            <Suspense fallback="loading">
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: Colors.primary,
                  },
                  components: {
                    Table: {
                      headerColor: Colors.headerTextColor,
                      rowSelectedBg: Colors.white,
                      rowSelectedHoverBg: Colors.hoverGrey,
                    },
                    Radio: {
                      buttonCheckedBg: Colors.primary,
                      buttonSolidCheckedActiveBg: Colors.primary,
                    },
                  },
                }}
              >
                <Router />
              </ConfigProvider>
            </Suspense>
          </I18nextProvider>
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  </React.StrictMode>
);
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
