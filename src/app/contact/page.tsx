export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 text-white flex flex-col">
      <header className="w-full p-6 bg-gray-950 flex justify-between shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-wide text-indigo-400">NextSocial</h1>
        <nav className="space-x-6 text-lg">
          <a href="/" className="hover:text-indigo-300">Home</a>
          <a href="/about" className="hover:text-indigo-300">About</a>
          <a href="/contact" className="hover:text-indigo-300">Contact</a>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center">
        <h2 className="text-5xl font-bold mb-6">Contact Us</h2>
        <p className="max-w-xl text-gray-300 mb-6">
          We'd love to hear from you. Get in touch and let's create something amazing together.
        </p>
        <img
          src="/contact.jpg"
          alt="Contact"
          className="w-96 h-64 object-cover rounded-2xl shadow-xl border border-gray-700"
        />
      </main>

      <footer className="bg-gray-950 text-center py-4 text-gray-400 text-sm">
        © 2025 NextSocial. Contact us anytime.
      </footer>
    </div>
  );
}
