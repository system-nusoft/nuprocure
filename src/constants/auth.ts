export enum AUTH_CONSTANTS {
  ROLEID = 1,
}

export const REFRESH_TOKEN_HEADER = 'x-auth-token';

export const publicRoutes = [
  {
    path: '/login',
    title: 'Login',
  },
  {
    path: '/',
    title: 'Login',
  },
  {
    path: '/forgot-password',
    title: 'Forget Password',
  },
  {
    path: '/signup',
    title: 'Sign Up',
  },
  {
    path: '/onboarding',
    title: 'Sign Up',
  },
];
