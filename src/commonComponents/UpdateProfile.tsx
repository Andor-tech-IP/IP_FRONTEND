import { useState } from "react";
import { X, Camera } from 'lucide-react';

export interface IAppProps {
  isOpen: boolean,
  onClose: () => void
}

export function UpdateProfile({ isOpen, onClose }: IAppProps) {
  if (!isOpen) return null;
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [about, setAbout] = useState("");
  const [phone, setPhone] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    if (about.trim()) {
      formData.append("about", about);
    }

    if (phone.trim()) {
      formData.append("phone", phone);
    }

    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    {/*// send to backend
  await fetch("/api/profile/update", {
    method: "POST",
    body: formData,
  });*/}
    setAbout("")
    setPhone("")
    setProfileImage("")
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm dark:text-accent-background">
      <div className="w-full max-w-lg rounded-2xl bg-foreground dark:bg-background p-6 shadow-xl">
        <div className='flex justify-between items-center'>
          <h4 className='text-black'>Update Profile</h4>
          <button onClick={onClose} className='text-muted-foreground cursor-pointer'><X /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Profile Photo */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={profileImage || ""}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border "
              />
              <label
                htmlFor="profileImage"
                className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-1.5 rounded-full cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </label>
              <input
                id="profileImage"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Click the camera icon to update profile photo
            </p>
          </div>

          {/* About */}
          <div>
            <label className="block text-sm font-medium mb-1">About</label>
            <textarea
              rows={4}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Tell something about yourself..."
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-4 py-2 text-sm rounded-md border  hover:bg-gray-400 hover:text-white cursor-pointer"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
