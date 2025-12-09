import React from "react";
import Button from "../components/ui/Button";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const SearchPage = () => {
  const [search, setSearch] = useState("");
  const [filterUser, setFilterUser] = useState([]);
  const { suggested } = useSelector((store) => store.user);
  console.log(filterUser);

  const inputHandler = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      let filter = suggested.filter((user) =>
        user.username.toLowerCase().includes(search.toLowerCase())
      );
      setFilterUser(filter);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const inputSubmitHandler = (e) => {
    e.preventDefault();
    setSearch(" ");
    console.log(search);
  };
  return (
    <div className="flex justify-center pt-20">
      <div className="flex flex-col w-1/2 ">
        <form onSubmit={inputSubmitHandler} className="flex gap-2">
          <input
            type="text"
            placeholder="Search user here..."
            value={search}
            onChange={inputHandler}
            className="px-4 py-2 border outline-none w-1/1"
          />
          <Button className="bg-black hover:bg-zinc-700 text-white px-10 ">
            Search
          </Button>
        </form>

        <div className="mt-5">
          {filterUser.map((user) => (
            <Link key={user._id} to={`/profile/${user._id}`}>
              <div
                className={`bg-gray-200 hover:bg-gray-400 px-4 py-2 text-xl border-b mb-1`}
              >
                {user.username}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
