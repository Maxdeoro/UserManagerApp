import { configureStore } from "@reduxjs/toolkit";
import userListReducer from './features/usersList/userListSlice';

const store = configureStore({
    reducer: {
        userList: userListReducer,
    },
});

export default store;