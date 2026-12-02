
import { useEffect, useState } from "react";
import { UserPlus, Save, X } from "lucide-react";

function UserForm({
  onUserAdded,
  editingUser,
  onUserUpdated,
  onCancelEdit,
}) {
  const initialForm = {
    name: "",
    email: "",
    age: "",
    city: "",
  };

  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || "",
        email: editingUser.email || "",
        age: editingUser.age ?? "",
        city: editingUser.city || "",
      });
    } else {
      setFormData(initialForm);
    }
  }, [editingUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      ...formData,
      age: Number(formData.age),
    };

    try {
      if (editingUser) {
        await onUserUpdated(editingUser._id, userData);
      } else {
        await onUserAdded(userData);
      }

      setFormData(initialForm);
    } catch (error) {
      console.error("Error saving user:", error);
    }
  };

  const inputClass =
    "w-full px-4 py-3 mt-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none transition focus:border-[#5145CD] focus:ring-2 focus:ring-purple-100 placeholder:text-gray-400";

  return (
    <div>
      {/* Form Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-50 text-[#5145CD] rounded-lg">
              {editingUser ? <Save size={20} /> : <UserPlus size={20} />}
            </div>

            <h2 className="text-lg font-bold text-[#20243A]">
              {editingUser ? "Edit User Details" : "Add New User"}
            </h2>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            {editingUser
              ? "Update the information for this user."
              : "Enter user details to add a new member."}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Age
            </label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              className={inputClass}
              min="1"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              City
            </label>
            <input
              type="text"
              name="city"
              placeholder="Enter city"
              value={formData.city}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">

          {editingUser && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              <X size={17} />
              Cancel
            </button>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#5145CD] text-white rounded-lg text-sm font-semibold hover:bg-[#4035B5] shadow-md shadow-purple-200 transition"
          >
            {editingUser ? <Save size={17} /> : <UserPlus size={17} />}
            {editingUser ? "Update User" : "Add New User"}
          </button>

        </div>
      </form>
    </div>
  );
}

export default UserForm;
