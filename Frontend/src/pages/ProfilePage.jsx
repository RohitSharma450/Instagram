import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import UserPost from "../components/UserPost";
import axios from "axios";
import { setUserProfile } from "../redux/slice/userSlice";

const ProfilePage = () => {
  const user = useSelector((store) => store.user.value);
  const { userProfile } = useSelector((store) => store.user);
  const { socket } = useSelector((store) => store.socket);
  const [isFollowing, setIsFollowing] = useState(false);
  const dispatch = useDispatch();
  console.log(socket);

  const isOwnProfile = user?._id === userProfile?._id;

  // Setup initial following state
  useEffect(() => {
    if (userProfile && user?._id) {
      setIsFollowing(userProfile.followers?.includes(user._id));
    }
  }, [userProfile, user?._id]);

  // Listen for real-time updates from backend
  useEffect(() => {
    if (!socket) return;

    socket.on("profileUpdated", (updatedUser) => {
      if (updatedUser._id === userProfile._id) {
        dispatch(setUserProfile(updatedUser));
      }
    });

    return () => {
      socket.off("profileUpdated");
    };
  }, [socket, userProfile, dispatch]);

  // ✅ Follow or unfollow handler
  const followAndUnfollow = async () => {
    try {
      const actionType = isFollowing ? "unfollow" : "follow";

      const res = await axios.post(
        `http://localhost:3000/api/user/follow-unfollow/${userProfile?._id}`,
        { action: actionType },
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsFollowing(!isFollowing);
        const updatedFollowers = isFollowing
          ? userProfile.followers.filter((id) => id !== user._id)
          : [...userProfile.followers, user._id];

        dispatch(
          setUserProfile({
            ...userProfile,
            followers: updatedFollowers,
          })
        );

        // 🔹 Emit to backend to broadcast update
        socket.emit("profileUpdate", { userId: userProfile._id });
      }
    } catch (error) {
      console.log("Follow-Unfollow Error:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pt-20 px-6">
      <div className="flex gap-10 items-start">
        <img
          src={userProfile?.profilePicture || "/default-avatar.png"}
          alt={userProfile?.username || "User profile"}
          className="w-32 h-32 rounded-full object-cover"
        />

        <div className="flex flex-col">
          <div className="flex gap-5 items-center">
            <h3 className="text-xl font-semibold">{userProfile?.username}</h3>

            {isOwnProfile ? (
              <Link to={`/edit/${userProfile?._id}`}>
                <button className="bg-gray-400 rounded-xl text-white px-4 py-2">
                  Edit Profile
                </button>
              </Link>
            ) : (
              <>
                <button
                  className={`rounded-xl text-white px-4 py-2 ${
                    isFollowing ? "bg-red-500" : "bg-blue-500"
                  }`}
                  onClick={followAndUnfollow}
                >
                  {isFollowing ? "Unfollow" : "Follow"}
                </button>
                <Link>
                  <button className="bg-gray-400 rounded-xl text-white px-4 py-2">
                    Message
                  </button>
                </Link>
              </>
            )}
          </div>

          <div className="flex gap-7 mt-5">
            <p>
              {userProfile?.posts?.length || 0} <span>posts</span>
            </p>
            <p>
              {userProfile?.followers?.length || 0} <span>followers</span>
            </p>
            <p>
              {userProfile?.following?.length || 0} <span>following</span>
            </p>
          </div>

          <div className="pt-10">
            <p>{userProfile?.bio || "I am a Full Stack Developer Soon"}</p>
          </div>
        </div>
      </div>

      <hr className="mt-12" />
      <UserPost />
    </div>
  );
};

export default ProfilePage;
