import { applyMiddleware, createStore } from "redux";
import { userListReducer } from "./features/usersList/userListSlice";
import { thunk } from "redux-thunk";

const store = createStore(userListReducer, applyMiddleware(thunk));

export default store;

console.log(store.getState());