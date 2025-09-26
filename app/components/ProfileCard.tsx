type ProfileCardProps = {
  name: string;
  studentId: string;
  role: string;
};
import { FaFacebook, FaInstagram, FaLinkedin, FaGoogle } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function ProfileCard({ name, studentId, role }: ProfileCardProps) {
  return (
    <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-xl p-5">
      <div className="flex flex-col items-center">
        <h3 className="mt-4 text-lg font-light">
          <span className="text-orange-600">K</span>
          <span className="text-white">ritteera</span>
        </h3>
        {/* Avatar */}
        <div className="w-34 h-34 rounded-lg overflow-hidden border-1 border-neutral-800">
          <img
            src="/profile.png"
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <p className="text-sm text-gray-400">STU ID: {studentId}</p>
        <p className="text-sm text-gray-500">{role}</p>

        {/* Socials */}
         <div className="flex gap-4 text-white-400 mt-4">
      <a href="#"><FaFacebook className="hover:text-white-400" size={20} /></a>
      <a href="#"><FaXTwitter className="hover:text-white-400" size={20} /></a>
      <a href="#"><FaInstagram className="hover:text-white-400" size={20} /></a>
      <a href="#"><FaLinkedin className="hover:text-white-400" size={20} /></a>
      <a href="#"><FaGoogle className="hover:text-white-400" size={20} /></a>
        </div>

        {/* Button */}
        <button className="mt-6 w-full bg-orange-600 hover:bg-orange-600 text-black font-ExtraLight py-2 rounded-lg shadow-md">
          HIRE ME !
        </button>
      </div>
    </div>
  );
}
