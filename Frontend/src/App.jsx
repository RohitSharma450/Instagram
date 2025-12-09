import React, { useEffect, useRef } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { setSocket } from "./redux/slice/socketSlice";
import { setOnlineUser } from "./redux/slice/chatSlice";
import { API_CONFIG } from "./config/Constants";
import { setNotification } from "./redux/slice/rtnSlice";

const App = () => {
  const user = useSelector((store) => store.user.value);
  const { socket } = useSelector((store) => store.socket);
  const dispatch = useDispatch();
  const socketRef = useRef(null);

  useEffect(() => {
    if (user) {
      socketRef.current = io(API_CONFIG.BASE_URL, {
        query: { userId: user._id },
        transports: ["websocket"],
      });

      dispatch(setSocket(socketRef.current));

      socketRef.current.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUser(onlineUsers));
      });

      socketRef.current.on("updateLikes", (notification) => {
        dispatch(setNotification(notification));
      });

      socketRef.current.on("connect_error", (err) => {
        console.error("Socket connection error:", err);
      });

      return () => {
        if (socketRef.current) {
          socketRef.current.close();
          dispatch(setSocket(null));
        }
      };
    } else if (socket) {
      socketRef.current.close();
      dispatch(setSocket(null));
    }
  }, [user, dispatch]);

  return (
    <div>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default App;
