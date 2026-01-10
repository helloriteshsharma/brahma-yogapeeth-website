import { useParams, Link } from "react-router-dom";
import { mentors } from "../data/mentors";

const MentorDetails = () => {
  const { id } = useParams();
  const mentor = mentors.find((m) => m.id === id);

  if (!mentor) {
    return (
      <h1 className="text-center mt-20 text-2xl font-semibold text-gray-700">
        Mentor Not Found
      </h1>
    );
  }

  return (
    <section className="w-full bg-gradient-to-br from-blue-50 via-white to-purple-100 px-4 md:px-16 py-24">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">

        {/* Name & Speciality */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {mentor.name}
          </h1>
          <p className="text-lg md:text-xl text-blue-600 font-medium mt-1">
            {mentor.speciality}
          </p>
        </div>

        {/* Increased Image Size */}
        <div className="w-56 h-56 md:w-72 md:h-72">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-full h-full object-cover rounded-full shadow-xl border-4 border-white"
          />
        </div>

        {/* Description */}
        <div className="text-center space-y-4 text-gray-600 leading-relaxed text-base md:text-lg max-w-3xl px-2">
          {mentor.desc.map((para, idx) => (
            <p key={idx} className="opacity-90">
              {para}
            </p>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 text-3xl mt-4">
          {mentor.instagram && (
            <a
              href={mentor.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-orange-500 hover:text-orange-600 transition"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
          )}

          {mentor.youtube && (
            <a
              href={mentor.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-orange-500 hover:text-orange-600 transition"
            >
              <i className="fa-brands fa-youtube"></i>
            </a>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Link
            to="/about/mentors"
            className="px-8 py-3 rounded-md bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition"
          >
            ← Back to Mentors
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MentorDetails;
