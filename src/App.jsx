import { useEffect, useRef, useState } from "react";

export default function App() {
  const [attempts, setAttempts] = useState(0);
  const [forgiven, setForgiven] = useState(false);

  const audioRef = useRef(null);

  const yesScale = 1 + attempts * 0.15;
  const noScale = 1 - attempts * 0.2;
  const noVisible = attempts < 2;

  // Try autoplay when page loads
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.6;

      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked by browser");
      });
    }
  }, []);

  // fallback if autoplay blocked
  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  };

  const handleNo = () => {
    startMusic();
    setAttempts((prev) => prev + 1);
  };

  const handleYes = () => {
    startMusic();
    setForgiven(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-400 to-pink-500 flex items-center justify-center overflow-hidden relative px-4">

      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mp3" />
      </audio>

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <span
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${15 + Math.random() * 35}px`,
              opacity: 0.5,
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Success Modal */}
      {forgiven && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">

          <div className="bg-white rounded-3xl p-10 text-center shadow-2xl max-w-md w-full animate-fadeIn">

            <div className="text-7xl mb-4">
              💖
            </div>

            <h2 className="text-5xl font-extrabold text-pink-600 mb-4">
              I Love You ❤️
            </h2>

            <p className="text-gray-700 text-xl leading-relaxed mb-6 font-medium">
              You mean everything to me 🥹
              <br />
              I love you more than words can explain.
            </p>

            <div className="bg-pink-100 rounded-2xl p-4 text-pink-700 font-bold text-lg">
              Forever & Always 💞
            </div>

          </div>
        </div>
      )}

      {/* Main Card */}
      <div className="relative z-10 bg-black/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-10 text-center w-full max-w-2xl mt-6">

        <div className="text-7xl mb-6">
          🌹
        </div>

        <h1 className="text-6xl font-extrabold text-white drop-shadow-lg mb-6 leading-tight">
          I’m Really Sorry 💔
        </h1>

        <p className="text-white text-2xl leading-relaxed mb-8 font-medium drop-shadow-md">
          I know I made mistakes...
          <br />
          But please know one thing 🥺
        </p>

        {/* Love Message Box */}
        <div className="bg-white/25 border border-white/30 rounded-3xl p-8 mb-10 shadow-lg">

          <p className="text-5xl font-extrabold text-white drop-shadow-lg">
            I Love You A Lot ❤️
          </p>

          <p className="text-white text-xl mt-5 font-medium drop-shadow-md">
            More than words can explain ✨
          </p>

        </div>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mt-8">

          {/* YES BUTTON */}
          <button
            onClick={handleYes}
            style={{
              transform: `scale(${yesScale})`,
            }}
            className="bg-pink-200 hover:bg-pink-700 text-black hover:text-white font-bold px-10 py-5 rounded-2xl shadow-2xl transition-all duration-300 text-2xl min-w-[260px]"
          >
            I Forgive You 💕
          </button>

          {/* NO BUTTON */}
          {noVisible && (
            <button
              onClick={handleNo}
              style={{
                transform: `scale(${noScale})`,
              }}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-10 py-5 rounded-2xl shadow-xl transition-all duration-300 text-2xl min-w-[260px]"
            >
              Still Angry 😢
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="mt-10 text-white text-2xl font-bold h-10 drop-shadow-lg">

          {attempts === 1 && (
            <p>
              Please don’t stay mad at me 🥺
            </p>
          )}

          {attempts === 2 && (
            <p>
              I’ll keep loving you forever ❤️
            </p>
          )}

        </div>
      </div>
    </div>
  );
}