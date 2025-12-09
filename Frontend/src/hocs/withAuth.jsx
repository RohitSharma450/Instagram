import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const withAuth = (WrappedComponent) => {
  return (props) => {
    const navigate = useNavigate();
    const user = useSelector((state) => state.user.value);

    useEffect(() => {
      if (!user) {
        navigate("/register");
      }
    }, [user, navigate]);

    return user ? <WrappedComponent {...props} /> : null;
  };
};

export default withAuth;
