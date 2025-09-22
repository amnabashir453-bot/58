export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 text-white flex flex-col">
      {/* Header */}
      <header className="w-full p-6 bg-gray-950 flex justify-between shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-wide text-blue-400">NextSocial</h1>
        <nav className="space-x-6 text-lg">
          <a href="/" className="hover:text-blue-300">Home</a>
          <a href="/about" className="hover:text-blue-300">About</a>
          <a href="/contact" className="hover:text-blue-300">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center">
        <h2 className="text-5xl font-bold mb-6">Welcome to Home Page</h2>
        <p className="max-w-xl text-gray-300 mb-6">
          A modern platform to connect, share, and explore. Designed with style and power.
        </p>
        <img
          src="/home.jpg"
          alt="Home"
          className="w-96 h-64 object-cover rounded-2xl shadow-xl border border-gray-700"
        />
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-center py-4 text-gray-400 text-sm">
        © 2025 NextSocial. All rights reserved.
      </footer>
    </div>
  );
}
