import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('userName');
    if (saved) setUserName(saved);
  }, []);

  const saveUserName = (name) => {
    localStorage.setItem('userName', name);
    setUserName(name);
    return true;
  };

  return (
    <UserContext.Provider value={{ userName, saveUserName }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
