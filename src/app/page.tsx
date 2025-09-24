export default function HomePage() {
  return (
    <main className="font-sans">
      {/* Hero Section */}
      <section className="p-8 text-center bg-gray-100 space-y-4">
        <h1 className="text-5xl font-bold">Welcome to TechZone</h1>
        <p className="text-gray-700">
          Discover the latest gadgets and electronics at unbeatable prices.
        </p>
        <img
          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900"
          alt="Electronics Hero"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* About Section */}
      <section className="p-8 text-center bg-white space-y-4">
        <h2 className="text-4xl font-bold">About Us</h2>
        <p className="mx-auto max-w-2xl text-gray-600">
          At TechZone, we bring you cutting-edge technology and the latest
          electronic devices. From smartphones to smart homes, our mission is to
          make your life smarter and easier.
        </p>
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
          alt="About Electronics Shop"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* Contact Section */}
      <section className="p-8 mx-auto max-w-md bg-gray-100 space-y-6">
        <h2 className="text-4xl font-bold text-center">Contact Us</h2>
        <img
          src="https://images.unsplash.com/photo-1581091870622-7e0cdfbb6790?w=800"
          alt="Contact Electronics"
          className="mx-auto mb-6 rounded-xl shadow-lg"
        />
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 w-full border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 w-full border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="p-2 w-full border rounded"
          ></textarea>
          <button
            type="submit"
            className="px-4 py-2 w-full text-white bg-blue-600 rounded"
          >
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="p-4 mt-12 text-center border-t">
        <p className="text-gray-600">© 2025 TechZone. All rights reserved.</p>
      </footer>
    </main>
  );
}
