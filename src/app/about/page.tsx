export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white flex flex-col">
      <header className="w-full p-6 bg-gray-950 flex justify-between shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-wide text-purple-400">NextSocial</h1>
        <nav className="space-x-6 text-lg">
          <a href="/" className="hover:text-purple-300">Home</a>
          <a href="/about" className="hover:text-purple-300">About</a>
          <a href="/contact" className="hover:text-purple-300">Contact</a>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center">
        <h2 className="text-5xl font-bold mb-6">About Us</h2>
        <p className="max-w-xl text-gray-300 mb-6">
          Learn more about our journey, our mission, and the values that drive us.
        </p>
        <img
          src="/about.jpg"
          alt="About"
          className="w-96 h-64 object-cover rounded-2xl shadow-xl border border-gray-700"
        />
      </main>

      <footer className="bg-gray-950 text-center py-4 text-gray-400 text-sm">
        © 2025 NextSocial. Built with passion.
      </footer>
    </div>
  );
}
