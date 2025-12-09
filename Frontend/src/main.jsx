import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Layout from "./pages/LayoutPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import EditPage from "./pages/EditPage.jsx";
import { store } from "./redux/store.js";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import MessagesPage from "./pages/MessagesPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";

const persistor = persistStore(store);

const browserRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/profile/:id", element: <ProfilePage /> },
      { path: "/edit/:id", element: <EditPage /> },
      { path: "/search", element: <SearchPage /> },
      { path: "/explore", element: <ExplorePage /> },
    ],
  },
  { path: "/register", element: <AuthPage /> },
  { path: "/messages", element: <MessagesPage /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
        <RouterProvider router={browserRouter} />
      </PersistGate>
    </Provider>
  </StrictMode>
);
