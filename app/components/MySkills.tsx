"use client";

import { FaReact, FaFigma, FaHtml5, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const skills = [
  { name: "React", level: "60%", icon: <FaReact size={32} className="text-sky-400 " /> },
  { name: "Figma", level: "85%", icon: <FaFigma size={32} className="text-white" /> },
  { name: "HTML/CSS", level: "80%", icon: <FaHtml5 size={32} className="text-orange-500" /> },
  { name: "Next.js", level: "80%", icon: <SiNextdotjs size={32} className="text-white" /> },
  { name: "Java Script", level: "60%", icon: <FaNodeJs size={32} className="text-green-500" /> },
  { name: "GitHub", level: "90%", icon: <FaGithub size={32} className="text-white" /> },
];

export default function MySkills({ small = false }: { small?: boolean }) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 gap-4`}>
      {skills.map((skill, index) => (
        <div
          key={index}
          className={`flex flex-col items-center justify-center ${
            small ? "p-4" : "p-6"
          } bg-neutral-1000 rounded-2xl shadow-xl hover:scale-105 transition-transform backdrop-blur-md border border-gray-700`}
        >
          {skill.icon}
          <p className={`mt-3 ${small ? "text-sm" : "text-lg"} font-semibold`}>
            {skill.name}
          </p>
          <span className={`mt-1 text-orange-500 font-bold ${small ? "text-xs" : "text-sm"}`}>
            {skill.level}
          </span>
        </div>
      ))}
    </div>
  );
}
