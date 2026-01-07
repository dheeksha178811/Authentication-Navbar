import React, { useContext } from 'react';
import AuthProvider, { AuthContext } from './context/AuthContext';
import AppNavbar from './components/AppNavbar';

const MainApp = () => {
  const { isLoggedIn, user, login, logout } = useContext(AuthContext);

  return (
    <AppNavbar
      isLoggedIn={isLoggedIn}
      user={user}
      login={login}
      logout={logout}
    />
  );
};

const App = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

export default App;
