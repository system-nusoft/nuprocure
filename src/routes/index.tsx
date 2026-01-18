import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NotFound from 'src/components/not-found';
import { getLoggedInUserLoading } from 'src/store/selectors/features/loggedUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import Authroute from '../routes/Authroute';

const Router: React.FC = () => {
  const isLoggedIn = useSelector(getLoginData);
  const loading = useSelector(getLoggedInUserLoading);
  const [isLoading, setIsLoading] = React.useState(true);
  const dispatch = useDispatch();

  React.useLayoutEffect(() => {
    setIsLoading(true);
    if (isLoggedIn) {
      dispatch(
        RequestAppAction.fetchGetUser({
          id: isLoggedIn?.id,
          cbSuccess: () => {
            setIsLoading(false);
          },
        })
      );
    } else {
      setIsLoading(false);
    }
  }, [isLoggedIn]);
  return (
    <div className="wrapper h-100">
      <BrowserRouter>
        <Routes>
          {isLoading ? (
            <Route
              path="*"
              element={<NotFound isLoading={isLoading || loading} />}
            />
          ) : (
            <Route path="*" element={<Authroute />} />
          )}
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default React.memo(Router);