import React, {
  createContext,
  useState,
  useContext
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user] = useState({
    id: 1,
    firstName: "Mayowa",
    lastName: "Olusori",
    email: "mayowa@banka.com",
    accountNumber: "0123456789"
  });

  const [isAuthenticated] = useState(true);

  const logout = () => {
    console.log("Mock Logout");
  };

  const navigateToLogin = () => {
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoadingAuth: false,
        isLoadingPublicSettings: false,
        authError: null,
        appPublicSettings: null,
        authChecked: true,
        logout,
        navigateToLogin,
        checkUserAuth: () => {},
        checkAppState: () => {}
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};