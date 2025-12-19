// ================================
// AI Canva‑Style Website (Single‑File Demo)
// Tech: React + Tailwind (Next.js compatible)
// ================================

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold">Creativa AI</h1>
        <nav className="space-x-4">
          <button className="font-medium">Home</button>
          <button className="font-medium">Templates</button>
          <button className="font-medium">AI Assistant</button>
          <button className="px-4 py-2 bg-black text-white rounded-xl">Login</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-5xl font-extrabold mb-4">
          Design & Videos Powered by AI
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Create stunning designs and high‑quality videos using your personal AI assistant.
        </p>
        <button className="px-8 py-4 bg-black text-white rounded-2xl text-lg shadow-lg">
          Start Creating Free
        </button>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 px-6 pb-20">
        {["Canva‑Like Editor", "AI Video Generator", "Personal AI Assistant"].map(
          (item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item}</h3>
              <p className="text-gray-600">
                High‑quality tools designed for speed, creativity, and simplicity.
              </p>
            </div>
          )
        )}
      </section>

      {/* AI Assistant Section */}
      <section className="bg-white px-6 py-16">
        <h3 className="text-3xl font-bold mb-6 text-center">Your Personal AI</h3>
        <div className="max-w-3xl mx-auto bg-gray-100 rounded-2xl p-6">
          <div className="h-48 bg-white rounded-xl p-4 mb-4 overflow-y-auto">
            <p className="text-gray-700">👩‍💻 AI: How can I help you today?</p>
          </div>
          <input
            placeholder="Create a 30‑second motivational video..."
            className="w-full p-4 rounded-xl border"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500">
        © 2025 Creativa AI — All rights reserved
      </footer>
    </div>
  );
}

/*
HOW TO RUN THIS WEBSITE
-----------------------
1) Create a Next.js app:
   npx create-next-app creativa-ai

2) Replace pages/index.js with this file

3) Install Tailwind CSS

4) Run:
   npm run dev

You now have a working Canva‑style AI website UI.
*/
