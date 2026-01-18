import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import NotFound from 'src/components/not-found';
import SideBar from 'src/components/side-bar';
import { validatePermission } from 'src/constants/constants';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import { getLoginData } from 'src/store/selectors/features/login';
import privateRouteConfig from './private-route-config';

/*
 * TODO: when user loggedIn he/she unable to goto public routes
 *  ie: ('/about', '/contact', 'any other public route')
 */
const PrivateRoutes = () => {
  const isLoggedIn = useSelector(getLoginData);
  const [allowedRoutes, setAllowedRoutes]: any = React.useState([]);
  const userPermissions: any = useSelector(getLoggedUserData);

  const returnRoutes = () => {
    let allRoutes = privateRouteConfig.filter((i) => {
      if (i?.role) {
        if (
          validatePermission(
            userPermissions?.role,
            i.role,
            userPermissions?.createdBy
          ) &&
          i.permission.includes(isLoggedIn?.type)
        ) {
          return i;
        }
      } else {
        return i.permission.includes(isLoggedIn?.type);
      }
    });
    setAllowedRoutes(allRoutes);
  };

  React.useLayoutEffect(() => {
    returnRoutes();
  }, [isLoggedIn, userPermissions]);

  return (
    <Routes>
      <Route path="*" element={<NotFound />} />
      {allowedRoutes.map(
        (
          i: {
            path: string;
            component: ReactNode;
            title: string;
            tab: string;
          },
          index: number
        ) => (
          <Route
            key={index}
            path={i.path}
            element={
              <SideBar tab={i?.tab} path={i?.path} title={i?.title}>
                {i.component}
              </SideBar>
            }
          />
        )
      )}
    </Routes>
  );
};

export default memo(PrivateRoutes);
