export const ADD_USER = "ADD_USER";
export const REMOVE_USER = "REMOVE_USER";
export const SET_USERS = "SET_USERS";


export const addUser = (user) => ({ type: ADD_USER, payload: user });
export const removeUser = (id) => ({ type: REMOVE_USER, payload: id });
export const setUsers = (users) => ({ type: SET_USERS, payload: users });


const initialState = {
  users: [],
};


function usersReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    case REMOVE_USER:
      return { ...state, users: state.users.filter((u) => u.id !== action.payload) };
    case SET_USERS:
      return { ...state, users: action.payload };
    default:
      return state;
  }
}

export default usersReducer;
