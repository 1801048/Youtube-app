import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Head = () => {
  const dispatch = useDispatch();

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg">
      <div className="flex col-span-1">
        <img
          onClick={() => toggleMenuHandler()}
          className="h-10 cursor-pointer"
          alt="menu"
          src="https://static.vecteezy.com/system/resources/previews/002/292/406/large_2x/hamburger-menu-line-icon-free-vector.jpg"
        />
        <a href="/">
          <img
            className="h-10 mx-2"
            alt="youtube-logo"
            src="https://static.vecteezy.com/system/resources/previews/011/998/173/original/youtube-icon-free-vector.jpg"
          />
        </a>
      </div>
      <div className="col-span-10 px-10 flex items-center">
        <input
          className="w-1/2 border border-gray-400 p-2 rounded-l-full outline-none"
          type="text"
          placeholder="Search..."
        />

        <button className="border border-gray-400 px-5 py-2 rounded-r-full bg-gray-200">
          🔍
        </button>
      </div>
      <div className="col-span-1">
        <img
          className="h-8"
          alt="user"
          src="https://cdn-icons-png.flaticon.com/512/9131/9131478.png"
        />
      </div>
    </div>
  );
};

export default Head;
