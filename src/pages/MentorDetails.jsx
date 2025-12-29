import { useParams, Link } from "react-router-dom";
import { mentors } from "../data/mentors";

const MentorDetails = () => {
  const { id } = useParams();
  const mentor = mentors.find((m) => m.id === id);

  if (!mentor) {
    return (
      <h1 className="text-center mt-20 text-2xl">Mentor Not Found</h1>
    );
  }

  return (
    <section className="w-full bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 md:px-16 py-12 pb-28 pt-28">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">

        {/* Name & Speciality */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            {mentor.name}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mt-1">
            {mentor.speciality}
          </p>
        </div>

        {/* Smaller Image */}
        <div className="w-40 h-40 md:w-48 md:h-48">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-full h-full object-cover rounded-full shadow-lg"
          />
        </div>

        {/* Description */}
        <div className="text-center space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed px-2 md:px-0">
          {mentor.desc.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-2xl mt-4">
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
        <div className="mt-6 flex justify-center">
          <Link
            to="/about/mentors"
            className="px-6 py-3 rounded-full bg-orange-500 text-white font-medium shadow-lg hover:bg-orange-600 transition"
          >
            ← Back to Mentors
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MentorDetails;
