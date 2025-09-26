import ProfileCard from "./components/ProfileCard";
import Sidebar from "./components/Sidebar";

export default function Home() {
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
            <p className="text-3xl text-gray-300">
              Lets Work <span className="text-orange-600">Together !</span>
            </p>
            <h1 className="text-2xl md:text-5xl font-SemiBold leading-tight mt-3">
              Hi From <span className="text-orange-600">Kritteera</span>, <br />
              Interactive Designer & Fullstack Web Developer
            </h1>

            <p className="text-gray-400 mt-5 max-w-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
              tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
              architecto earum voluptas obcaecati corrupti voluptatem.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-md">
              <div className="bg-neutral-900 p-4 rounded-lg text-center">
                <p className="text-4xl font-ExtraLight text-orange-600">3+</p>
                <p className="text-xs text-gray-400">Years of Experience</p>
              </div>
              <div className="bg-neutral-900 p-4 rounded-lg text-center">
                <p className="text-4xl font-ExtraLight text-orange-600">10+</p>
                <p className="text-xs text-gray-400">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
          {/* ✅ Sidebar ขนาดเล็กชิดขวา */}
        <div className="absolute top-4 right-4">
          <div className="bg-gray-800 rounded-xs ">
            <Sidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
