import React,{ createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children  })=> {
    const [state, setState] = useState({ user: 'Prashanth'});

    return (
        <AppContext.Provider value={{state, setState}}>
          {children}
        </AppContext.Provider>
    );
};