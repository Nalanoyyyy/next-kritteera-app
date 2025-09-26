import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";

export default function Projects() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 p-6">
      <section className="w-full max-w-5xl rounded-2xl shadow-xl bg-neutral-900 text-white overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 md:p-10 items-start">
          
          {/* LEFT CARD */}
          <ProfileCard
            name="Kritteera"
            studentId="6552410004"
            role="Fullstack Web Developer"
          />

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 space-y-6">
            {/* หัวข้อ*/}
            <h2 className="text-3xl font-SemiBold">
              Featured <span className="text-orange-500">Projects</span>
            </h2>

            {/* โปรเจกต์ */}
            <div>
              <h3 className="text-lg font-semibold">
                Manage Task App - fullstack web development
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Here’s my latest project built with Next.js and Laravel, using TailwindCSS on the front-end.
                Watch the video to see the responsive landing page in action!
              </p>
            </div>

            {/* รูปภาพ*/}
            <div className="bg-neutral-150 rounded-lg overflow-hidden shadow-md">
              <img
                src="/image 1.png" 
                alt="Project Demo"
                width={400}
                height={250}
                className="w-120 h-auto rounded-lg"
              />
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center space-x-2 mt-4">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="absolute top-4 right-4">
          <Sidebar />
        </div>
      </section>
    </main>
  );
}
