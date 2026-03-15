import { createContext, useReducer, } from "react";



const AuthContext = createContext();

const initialState = {
  isLoggedIn: false
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        isLoggedIn: true
      }
    case 'LOGOUT':
      return {
        isLoggedIn: false
      }
    default:
      return state;
  }
}




const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const login = () => {
    dispatch({ type: 'LOGIN' });
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn: state.isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export { AuthContext, AuthProvider };