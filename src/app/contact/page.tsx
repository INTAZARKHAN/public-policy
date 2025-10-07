export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Contact Us</h2>
      <p className="text-gray-600 mb-8">
        Have questions or feedback? Reach out to our public policy support team.
      </p>

      <form className="flex flex-col gap-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 rounded-lg px-4 py-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 rounded-lg px-4 py-2"
        />
        <textarea
          placeholder="Your Message"
          className="border border-gray-300 rounded-lg px-4 py-2 h-32"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
