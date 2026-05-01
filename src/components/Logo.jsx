import { motion } from "framer-motion";

export default function Logo({ size = 32 }) {
  const s = size / 64;

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width={size}
      height={size}
      initial="hidden"
      animate="visible"
    >
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="logo-shine" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Background */}
      <motion.rect
        width="64"
        height="64"
        rx="14"
        fill="url(#logo-bg)"
        variants={{
          hidden: { scale: 0, opacity: 0 },
          visible: { scale: 1, opacity: 1 },
        }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      />

      {/* Shine overlay */}
      <motion.rect
        width="64"
        height="64"
        rx="14"
        fill="url(#logo-shine)"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      {/* Y - left stroke */}
      <motion.path
        d="M15 14L27 32V48"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.95"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 0.95 },
        }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
      />

      {/* Y - right stroke */}
      <motion.path
        d="M39 14L27 32"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.95"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 0.95 },
        }}
        transition={{ duration: 0.4, delay: 0.7, ease: "easeOut" }}
      />

      {/* C letter */}
      <motion.path
        d="M52 20C52 20 48 14 41 14C34 14 34 20 34 24V40C34 44 34 50 41 50C48 50 52 44 52 44"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.95"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 0.95 },
        }}
        transition={{ duration: 0.7, delay: 0.9, ease: "easeOut" }}
      />

      {/* Code brackets </> */}
      <motion.g
        variants={{
          hidden: { opacity: 0, y: 5 },
          visible: { opacity: 0.45, y: 0 },
        }}
        transition={{ duration: 0.4, delay: 1.4 }}
      >
        <path
          d="M17 52L13 55L17 58"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 51L19 59"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M23 52L27 55L23 58"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Cursor blink */}
      <motion.rect
        x="29"
        y="34"
        width="2.5"
        height="12"
        rx="1"
        fill="#fff"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, delay: 1.8 }}
      />
    </motion.svg>
  );
}
