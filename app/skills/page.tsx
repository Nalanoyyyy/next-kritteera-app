import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";
import MySkills from "../components/MySkills";

export default function SkillsPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 p-4 relative">
      <section className="w-full max-w-4xl rounded-[1.5rem] shadow-xl bg-neutral-900 text-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 md:p-8 items-start">
          
          {/* LEFT CARD */}
          <ProfileCard
            name="Kritteera"
            studentId="6552410004"
            role="Fullstack Web Developer"
          />

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div>
              <p className="text-4xl text-gray-300 font-SemiBold leading-looses mt-3">
                My <span className="text-orange-600">Skills</span>
              </p>
            </div>

            {/* 👉 SHOW MY SKILLS GRID HERE */}
            <MySkills />
          </div>
        </div>

        {/* Sidebar */}
        <div className="absolute top-4 right-4">
          <div className="bg-gray-800 rounded-lg shadow-md">
            <Sidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
