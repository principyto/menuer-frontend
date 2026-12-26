import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-fuchsia-400 via-50% to-cyan-300" />

      {/* Soft radial overlay for depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.2)_0%,_transparent_70%)]" />

      {/* Card container */}
      <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <Outlet />
      </div>
    </div>
  );
}
