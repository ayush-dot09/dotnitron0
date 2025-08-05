"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";

const Page = () => {
  useEffect(() => {
    // Mautic Tracking Script
    (function (w, d, t, u, n, a, m) {
      w["MauticTrackingObject"] = n;
      w[n] =
        w[n] ||
        function () {
          (w[n].q = w[n].q || []).push(arguments);
        };
      a = d.createElement(t);
      m = d.getElementsByTagName(t)[0];
      a.async = 1;
      a.src = u;
      m.parentNode.insertBefore(a, m);
    })(window, document, "script", "http://mautic.dotnitron.com/mtc.js", "mt");

    // Track pageview
    if (typeof window.mt === "function") {
      window.mt("send", "pageview");
    }

    // Redirect after short delay to ensure tracking fires
    const timer = setTimeout(() => {
      window.location.href = "https://cal.com/aditya-dotnitron";
    }, 500); // 0.5 second delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white text-center space-y-6">
      {/* Animated Spinner */}
      <motion.div
        className="h-16 w-16 rounded-full border-4 border-t-transparent border-white"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
      />

      {/* Fade-in & pulse message */}
      <motion.p
        className="text-xl font-semibold"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Your future is loading...
      </motion.p>

      <motion.p
        className="text-sm text-gray-400"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Hang tight, almost there!
      </motion.p>
    </div>
  );
};

export default Page;
