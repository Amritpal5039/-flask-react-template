import React from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import LoginForm from './login-form';

import { VerticalStackLayout, H2 } from 'frontend/components';
import routes from 'frontend/constants/routes';
import AuthenticationFormLayout from 'frontend/pages/authentication/authentication-form-layout';
import AuthenticationPageLayout from 'frontend/pages/authentication/authentication-page-layout';
import { AsyncError } from 'frontend/types';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const onSuccess = () => {
    navigate(routes.DASHBOARD);
  };

  const onError = (error: AsyncError) => {
    toast.error(error.message);
  };

  return (
    <AuthenticationPageLayout>
      <p>
        Hi my name is amritpal singh i have made changes in the login page
        according to your instructions
      </p>
      <AuthenticationFormLayout>
        <VerticalStackLayout>
          <H2>Log In</H2>
          <LoginForm onSuccess={onSuccess} onError={onError} />
        </VerticalStackLayout>
      </AuthenticationFormLayout>
    </AuthenticationPageLayout>
  );
};

export default Login;
