import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";

export default function Aboutme() {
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
              About <span className="text-orange-600">Me</span>
            </p>
            <h1 className="text-4xl md:text-4xl font-SemiBold leading-tight mt-3">
              I find fulfillment in blending visual design with the power of coding to create meaningful experiences.
            </h1>

            <p className="text-gray-400 mt-5 max-w-xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel debitis repudiandae aut ipsam suscipit nulla quod ratione asperiores qui eaque fugit vero necessitatibus ex repellendus provident quis, perspiciatis sunt, veniam inventore autem nostrum, ipsum harum. Enim voluptatem totam sint accusantium modi! Quas aspernatur, ex ipsa aut ipsum rerum nisi molestias iure perferendis architecto placeat perspiciatis consectetur possimus? Quae magni suscipit saepe? Iure sunt quisquam esse molestiae architecto itaque atque, sit maiores, repellat adipisci voluptas dolor dicta laudantium. Necessitatibus ipsum, expedita quisquam delectus a magni iusto, tempora dolores vero, libero incidunt? Aut a illo fuga. Fuga tempore assumenda consequuntur rem quos?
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
