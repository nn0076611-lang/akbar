export default function Contact() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">
        Support Our Cause
      </h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-2 rounded text-black"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-2 rounded text-black"
        />

        <textarea
          placeholder="Your Message"
          className="p-2 rounded text-black"
        ></textarea>

        <button className="bg-green-600 p-2 rounded hover:bg-green-700">
          Support Now
        </button>
      </form>
    </div>
  );
}