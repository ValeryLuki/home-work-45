import { createStore, combineReducers } from "redux";
import usersReducer from "./usersReducer";
import formReducer from "./formReducer";

const rootReducer = combineReducers({
  users: usersReducer,
  form: formReducer
});

const store = createStore(rootReducer);

export default store;
