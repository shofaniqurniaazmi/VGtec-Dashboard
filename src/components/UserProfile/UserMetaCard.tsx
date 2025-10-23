import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import Button from "../ui/button/Button";

export default function UserMetaCard() {
  const { isOpen, openModal, closeModal } = useModal();

  const defaultData = {
    name: "Shofani Qurnia",
    role: "Team Manager",
    location: "Arizona, United States",
    avatar: "/images/user/owner.jpg",
  };

  // Ambil dari localStorage kalau ada
  const [userData, setUserData] = useState(defaultData);
  const [formData, setFormData] = useState(userData);

  useEffect(() => {
    const stored = localStorage.getItem("userProfile");
    if (stored) {
      setUserData(JSON.parse(stored));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileUrl = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, avatar: fileUrl });
    }
  };

  const handleSave = () => {
    setUserData(formData);
    localStorage.setItem("userProfile", JSON.stringify(formData)); // simpan ke localStorage
    closeModal();
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
            {/* Avatar */}
            <div className="relative w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
              <img
                src={userData.avatar}
                alt="user"
                className="object-cover w-full h-full"
              />
            </div>

            {/* User Info */}
            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                {userData.name}
              </h4>
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {userData.role}
                </p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {userData.location}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setFormData(userData);
              openModal();
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 border rounded-full shadow hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
          >
            Edit
          </button>
        </div>
      </div>

      {/* Modal Edit */}
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[600px] m-4">
        <div className="relative w-full p-4 overflow-y-auto bg-white rounded-3xl dark:bg-gray-900 lg:p-8">
          <h4 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
            Edit Profile
          </h4>
          <form className="flex flex-col gap-5">
            <div>
              <Label>Avatar</Label>
              <input type="file" accept="image/*" onChange={handleAvatarChange} />
              {formData.avatar && (
                <img
                  src={formData.avatar}
                  alt="preview"
                  className="w-20 h-20 mt-2 rounded-full object-cover"
                />
              )}
            </div>

            <div>
              <Label>Name</Label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label>Role</Label>
              <Input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label>Location</Label>
              <Input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center justify-end gap-3 mt-4">
              <Button size="sm" variant="outline" onClick={closeModal}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave}>
                Save
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}
