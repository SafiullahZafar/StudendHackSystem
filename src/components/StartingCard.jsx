import image from "../images/image_3\.jpg";

export default function StartingCard() {
  return (
    <div className="w-full flex items-center justify-center bg-white py-16">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-6">
        
        {/* LEFT IMAGE CARD */}
        <div className="relative">
          {/* Background visible on top & left */}
          <div className="absolute -top-6 -left-6 w-full h-full bg-pink-300 rounded-xl" />
          
          {/* Image Card */}
          <div className="relative bg-white rounded-xl shadow-lg p-4">
            <img
              src={image}
              alt="Study Guide Preview"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Make studying class material quick and easy
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-md">
            Turn your slides, videos and notes into flashcard sets,
            practice tests and study guides.
          </p>

          <button className="mt-8 px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition">
            Try it out
          </button>
        </div>

      </div>
    </div>
  );
}