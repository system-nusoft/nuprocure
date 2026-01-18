import { Spin } from 'antd';
import { memo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { LoginLogo } from 'src/assets/svg';
import { getLoggedInUserLoading } from 'src/store/selectors/features/loggedUser';

interface props {
  isLoading?: boolean;
}
const NotFound = ({ isLoading }: props) => {
  const loading = useSelector(getLoggedInUserLoading);
  return (
    <div className="text-center  d-flex justify-content-center align-items-center h-100 w-100">
      {isLoading ? (
        <div className={`position-relative`}>
          <LoginLogo />
          <div className="position-absolute top-50 start-50">
            <Spin />
          </div>
        </div>
      ) : (
        <header className="bg-background min-h-screen flex flex-col justify-center items-center text-black">
          {loading ? (
            <Spin />
          ) : (
            <>
              <p data-cy="welcome-text">Not Found</p>
              <div className="flex-row">
                <Link to="/">Back to home</Link>
              </div>
            </>
          )}
        </header>
      )}
    </div>
  );
};

export default memo(NotFound);
