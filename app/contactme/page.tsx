import ProfileCard from "../components/ProfileCard";
import Sidebar from "../components/Sidebar";

export default function ContactMePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 p-4 relative">
      <section className="w-full max-w-5xl rounded-2xl shadow-xl bg-neutral-900 text-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-10 items-start">
          
          {/* LEFT CARD */}
          <ProfileCard
            name="Kritteera"
            studentId="6552410004"
            role="Fullstack Web Developer"
          />

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div>
              <h1 className="text-3xl md:text-3xl font-SemiBold">
                Contact <span className="text-orange-500">Me</span>
              </h1>
              <p className="text-gray-300 mt-1 text-sm">
                Let’s get in touch!
              </p>
            </div>

            {/* Form */}
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {/* Left column */}
              <div className="flex flex-col gap-3">
                <label className="flex flex-col">
                  Email
                  <input
                    type="email"
                    className="w-60 mt-1 p-2 rounded-md bg-transparent border-0 border-b focus:border-orange-500 outline-none"
                  />
                </label>
                <label className="flex flex-col">
                  Name
                  <input
                    type="text"
                    className="w-60 mt-1 p-2 rounded-md bg-transparent border-0 border-b focus:border-orange-500 outline-none"
                  />
                </label>
                <label className="flex flex-col col-span-2">
                  Content
                  <textarea
                    rows={4}
                    className="w-60 mt-1 p-2 rounded-md bg-transparent border-0 border-b focus:border-orange-500 outline-none resize-none"
                  />
                </label>
              </div>

              {/* Right column */}
              <div className="flex flex-col gap-3">
                <label className="flex flex-col">
                  Phone
                  <input
                    type="tel"
                    className="w-60 mt-1 p-2 rounded-md bg-transparent border-0 border-b focus:border-orange-500 outline-none"
                  />
                </label>
                <label className="flex flex-col">
                  Address
                  <input
                    type="text"
                    className="w-60 mt-1 p-2 rounded-md bg-transparent border-0 border-b focus:border-orange-500 outline-none"
                  />
                </label>
              </div>

              {/* Newsletter Checkbox */}
              <div className="md:col-span-2 flex items-center gap-2 text-gray-400 text-xs mt-2">
                <input type="checkbox" className="accent-orange-500" />
                <span>I would like to receive the newsletter.</span>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="mt-6 w-60 px-6 py-2 bg-orange-600 text-white font-semibold rounded-md hover:bg-orange-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar (absolute right) */}
        <div className="absolute top-4 right-4">
          <Sidebar />
        </div>
      </section>
    </main>
  );
}
