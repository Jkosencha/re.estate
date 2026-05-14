import { FaBell, FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
        <FaSearch className="text-gray-400" />

        <input
          type="text"
          placeholder="Search properties..."
          className="bg-transparent outline-none ml-3 w-full"
        />
      </div>

      {/* <div className="flex items-center gap-5">
        <FaBell className="text-xl text-gray-600" />

        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="rounded-full"
          />

          <div>
            <h4 className="font-semibold">Jennifer</h4>
            <p className="text-sm text-gray-500">Admin</p>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Navbar;