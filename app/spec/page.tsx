import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";
import { FaCode, FaGlobe, FaPenFancy } from "react-icons/fa";

export default function Spec() {
   const items = [
    {
      title: "Front end-developer",
      desc: "Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.",
      icon: <FaCode className="text-orange-500 text-xl" />,
    },
    {
      title: "UI/UX Designer",
      desc: "UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.",
      icon: <FaGlobe className="text-orange-500 text-xl" />,
    },
    {
      title: "Graphic designer",
      desc: "As a graphic designer, I transform ideas into visually striking and impactful designs.",
      icon: <FaPenFancy className="text-orange-500 text-xl" />,
    },
  ];

  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 p-6">
      <section className="relative w-full max-w-5xl rounded-2xl shadow-xl bg-neutral-900 text-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 md:p-10 items-start">
          
          {/* LEFT CARD */}
          <ProfileCard
            name="Kritteera"
            studentId="6552410004"
            role="Fullstack Web Developer"
          />

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 space-y-4">

          {/* ข้อความหัวข้อด้านบน */}
              <p className="text-4xl md:text-4xl font-SemiBold leading-tight mt-3">
               My <span className="text-orange-600">Specializations</span>
            </p>

           {/* กรอบข้อความ 3 อัน */}   
            {items.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-start border border-orange-500 rounded-lg p-3 hover:bg-neutral-800 transition max-w-md h-24"
              >
                {/* ข้อความ */}
                <div>
                  <h2 className="text-white font-semibold">{item.title}</h2>
                  <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                </div>

                {/* ICONS */}
                <div className="ml-4">{item.icon}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="absolute top-1/2 right-110-translate-y-1/2">
          <div className="bg-neutral-800 rounded-2xl p-3 shadow-lg">
            <Sidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
