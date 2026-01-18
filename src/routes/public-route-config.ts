import ForgetPassword from 'src/pages/auth/forget-password';
import Login from 'src/pages/auth/login';
import Onboarding from 'src/pages/auth/onboarding';
import SignUp from 'src/pages/auth/sign-up';

export default [
  {
    component: Login,
    path: '/login',
    title: 'Login',
  },
  {
    component: ForgetPassword,
    path: '/forgot-password',
    title: 'Forget Password',
  },
  {
    component: SignUp,
    path: '/signup',
    title: 'Sign Up',
  },
  {
    component: Onboarding,
    path: '/onboarding',
    title: 'onboarding',
  },
];
