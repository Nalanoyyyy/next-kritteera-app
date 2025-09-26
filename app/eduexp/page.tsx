import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";

export default function Eduexp() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 p-6">
      <section className="w-full max-w-5xl rounded-2xl shadow-xl bg-neutral-900 text-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 md:p-10 items-center">
          
          {/* LEFT CARD */}
          <ProfileCard
            name="Kritteera"
            studentId="6552410004"
            role="Fullstack Web Developer"
          />

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2">
            <p className="text-4xl md:text-4xl font-SemiBold leading-loose mt-3">
              Education & <span className="text-orange-600">Experience</span>
            </p>
            <p className="text-base text-orange-600 leading-loose mt-3">
              2022 - Present
            </p>
            <h1 className="text-sm md:text-base font-Bold leading-tight mt-3">
             UX/UI Designer
            </h1>
            <p className="text-sm text-gray-400 leading-tight mt-3">
              Freelance
            </p>
             <h1 className="text-sm md:text-base font-Bold leading-tight mt-3">
             Fullstack Web Developer
            </h1>
            <p className="text-sm text-gray-400 leading-tight mt-3">
              Freelance
            </p>
            <p className="text-base text-orange-600 leading-looses mt-3">
              2022 - 2025
            </p>
            <h1 className="text-sm md:text-base font-Bold leading-tight mt-3">
             Bachelor Degree in Technology Digital and Innovation
            </h1>
            <p className="text-sm text-gray-400 leading-tight mt-3">
              Southeast Asia University
            </p>
            <p className="text-base text-orange-600 leading-loose mt-3">
              2016 - 2022
            </p>
            <h1 className="text-sm md:text-base font-Bold leading-tight mt-3">
             High school
            </h1>
            <p className="text-sm text-gray-400 leading-tight mt-3">
              Matthayom Wat Nongkhaem School
            </p>
          </div>
        </div>
          {/* Sidebar */}
        <div className="absolute top-4 right-4">
          <div className="bg-gray-800 rounded-xs ">
            <Sidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
