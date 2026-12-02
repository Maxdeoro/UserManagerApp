import { combineReducers } from "redux";
import { userListReducer } from "./features/usersList/userListSlice";
import { userDetailsReducer } from "./features/userDetails/userDetailsSlice";

const rootReducer = combineReducers({
    userData: userListReducer,
    userDetails: userDetailsReducer,
});

export default rootReducer;