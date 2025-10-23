import React, { useContext } from "react";
import { AuthContext } from "../ContextApi/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Profile = () => {
  const { user,setuser,auth } = useContext(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;

    updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL,
    })
      .then(() =>{
        toast.success("Profile Updated Successfully!")
        setuser({...auth.currentUser,displayName:name,photoURL})
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="min-h-screen container md:my-4 rounded-2xl mx-auto flex items-center justify-center  md:p-4">
        <title>Kidz-Corner-Profile</title>
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all">
        {/* Header */}
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">My Profile</h2>

        {/* Profile Info */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg mb-3 hover:scale-105 transform transition">
            <img
              src={user?.photoURL || "https://i.ibb.co/6n0v4bF/default.png"}
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-lg font-semibold text-gray-700">{user?.displayName || "No Name"}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>

        {/* Update Form */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-center text-gray-700">Update Your Profile</h3>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
              <input
                type="text"
                name="name"
                defaultValue={user?.displayName}
                className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Photo URL</label>
              <input
                type="text"
                name="photoURL"
                defaultValue={user?.photoURL}
                className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#239EAB] via-[#3EB3C1] to-[#59C9D8] text-white font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
