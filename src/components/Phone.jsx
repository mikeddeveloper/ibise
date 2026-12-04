import { motion } from "framer-motion";
import Tappable from "./Tappable";

export default function Phone({ children, tone = "dark", className = "" }) {
  return (
    <div className={`phone phone--${tone} ${className}`}>
      <div className="phone__volume phone__volume--1" />
      <div className="phone__volume phone__volume--2" />
      <div className="phone__power" />

      <motion.div
        className="phone__bezel"
        whileTap={{ scale: 0.983 }}
        transition={{ duration: 0.15 }}
      >
        <div className="phone__island" />
        <div className="phone__screen">
          <div className="phone__glare" aria-hidden="true" />
          <div className="phone__statusbar">
            <span>9:41</span>
            <svg
              className="phone__statusbar-icons"
              width="54"
              height="12"
              viewBox="0 0 54 12"
              fill="none"
              aria-hidden="true"
            >
              <rect x="0" y="6" width="3" height="6" rx="0.5" fill="currentColor" />
              <rect x="5" y="4" width="3" height="8" rx="0.5" fill="currentColor" />
              <rect x="10" y="2" width="3" height="10" rx="0.5" fill="currentColor" />
              <rect x="15" y="0" width="3" height="12" rx="0.5" fill="currentColor" />
              <rect x="24" y="1.5" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1" />
              <rect x="25.5" y="3" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="39" y="4" width="1.5" height="4" rx="0.5" fill="currentColor" />
            </svg>
          </div>
          <Tappable className="phone__content">{children}</Tappable>
          <div className="phone__home-bar" />
        </div>
      </motion.div>
    </div>
  );
}
