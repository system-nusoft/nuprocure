import NavBar from 'src/components/nav-bar';
import PrivateRoutes from './privateRoutes';

const DashboardRoutes = () => {
  return (
    <div className="h-100 w-100 bg-background m-0 p-0">
      <NavBar />
      <PrivateRoutes />
    </div>
  );
};

export default DashboardRoutes;
