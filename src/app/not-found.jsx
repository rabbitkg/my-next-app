"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiRefreshCcw, FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden text-white">

      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] animate-pulse"></div>

      {/* Neon Glow Orbs */}
      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20 top-10 left-10 animate-ping"></div>
      <div className="absolute w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20 bottom-10 right-10 animate-ping delay-200"></div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateX: 40 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center p-10 max-w-xl w-full"
      >
        {/* Glitch 404 */}
        <h1 className="text-7xl font-extrabold relative glitch mb-4">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl font-bold mb-3 text-cyan-400">
          Page are not found
        </h2>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          Oops! You hit a broken level. This page doesn’t exist in this world.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <Link href="/">
            <button className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg shadow-lg shadow-cyan-500/40 hover:scale-110 transition">
              <FiHome /> Restart
            </button>
          </Link>

          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-6 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-black transition"
          >
            <FiRefreshCcw /> Retry
          </button>
        </div>
      </motion.div>

      {/* Glitch CSS */}
      <style jsx>{`
        .glitch {
          color: white;
          position: relative;
        }

        .glitch::before,
        .glitch::after {
          content: "404";
          position: absolute;
          left: 0;
          width: 100%;
          overflow: hidden;
          color: white;
        }

        .glitch::before {
          animation: glitchTop 1s infinite linear alternate-reverse;
          color: #00ffff;
        }

        .glitch::after {
          animation: glitchBottom 1s infinite linear alternate-reverse;
          color: #ff00ff;
        }

        @keyframes glitchTop {
          0% {
            clip-path: inset(0 0 80% 0);
            transform: translate(-2px, -2px);
          }
          100% {
            clip-path: inset(0 0 60% 0);
            transform: translate(2px, 2px);
          }
        }

        @keyframes glitchBottom {
          0% {
            clip-path: inset(80% 0 0 0);
            transform: translate(2px, 2px);
          }
          100% {
            clip-path: inset(60% 0 0 0);
            transform: translate(-2px, -2px);
          }
        }
      `}</style>
    </div>
  );
}