import { configureStore } from "@reduxjs/toolkit";
import adminPage from "./screens/adminPage/slice";
import favoritesPage from "./screens/favoritesPage/slice";
import homePage from "./screens/homePage/slice";
import ordersPage from "./screens/ordersPage/slice";
import roomsPage from "./screens/roomsPage/slice";

export const store = configureStore({
  reducer: { adminPage, favoritesPage, homePage, ordersPage, roomsPage },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
