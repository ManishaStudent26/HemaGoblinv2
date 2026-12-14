import * as React from 'react';
import { AppProvider } from '@toolpad/core/AppProvider';
//import {useNavigate } from 'react-router';
import { SignInPage } from '@toolpad/core/SignInPage';
import { useTheme } from '@mui/material/styles';
import RegisterForm from './register.jsx';
import { signInWithCredentials} from '../Firebase/auth';
import { useAuth } from '../Firebase/authContext.js';

const providers = [
  { id: 'credentials', name: 'Email and Password' },
];

export default function TestSignInPage() {
  const {useractive}=useAuth();
  const theme = useTheme();
  const navigate=useNavigate();

  return (
    <div>{useractive && (<Navigate to={'/dashboard'} replace={true} />)}
    <AppProvider>
       <SignInPage
       //provider is not use by needed for toolpad according to claude
        signIn={async(provider, formData)=>{try{
            const email = formData?.get('email');
            const password = formData?.get('password');

            if (!email || !password) {
              return { error: 'Email and password are required' };
            }

            const result = await signInWithCredentials(email, password);
            if (result.success ==true){
              navigate
              return console.log("Logged in")
            }
            else
              {return {error:result.error}}
          }
          catch (error) {
          return {
            error: error instanceof Error ? error.message : 'An error occurred',
          };
        }
      }}
        providers={providers}
        slotProps={{
          form: { noValidate: false },
          submitButton: {
            color: 'primary',
            variant: 'contained',
          },
        }}
        sx={{
          '& form > .MuiStack-root': {
            marginTop: '2rem',
            rowGap: '0.5rem',
          },
        }}
      />
      <RegisterForm/>
    </AppProvider>
</div>
  );
}
