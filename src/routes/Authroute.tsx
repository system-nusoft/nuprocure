import { memo } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from 'src/components/side-bar/types';
import { STATUS } from 'src/constants/status-types';
import ForgetPassword from 'src/pages/auth/forget-password';
import Login from 'src/pages/auth/login';
import Onboarding from 'src/pages/auth/onboarding';
import TokenExpired from 'src/pages/auth/password-token-expired';
import ResetPassword from 'src/pages/auth/reset-password';
import SignUp from 'src/pages/auth/sign-up';
import { getLoginData } from 'src/store/selectors/features/login';
import DashboardRoutes from './dashboardRoutes';

/*
 * TODO: when user loggedIn he/she unable to goto public routes
 *  ie: ('/about', '/contact', 'any other public route')
 */
const AuthRoutes = () => {
  const isLoggedIn = useSelector(getLoginData);

  return isLoggedIn && isLoggedIn?.status === STATUS.ACTIVE ? (
    <Routes>
      <Route path="*" element={<DashboardRoutes />} />
    </Routes>
  ) : (
    <Routes>
      <Route
        path="*"
        element={
          isLoggedIn && isLoggedIn?.status === STATUS.PENDING_APPROVAL ? (
            <Navigate
              to={ROUTES.ONBOARDING}
              state={{
                id: isLoggedIn?.id,
                status: isLoggedIn?.status,
                verified: isLoggedIn?.verified,
                type: isLoggedIn?.type,
              }}
            />
          ) : (
            <Navigate to={ROUTES.LOGIN} />
          )
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/reset-password/:id" element={<ResetPassword />} />
      <Route path="/token-expired" element={<TokenExpired />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
};

export default memo(AuthRoutes);
