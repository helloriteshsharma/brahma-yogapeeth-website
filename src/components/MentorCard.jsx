import { Link } from "react-router-dom";

const MentorCard = ({ mentor }) => {
  return (
    <div className="border border-orange-400 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col h-full w-full">
      
      {/* Image */}
      <div className="w-full aspect-square overflow-hidden rounded-t-2xl">
        <img
          src={mentor.image}
          alt={mentor.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow text-center">
        <h2 className="text-xl font-bold">{mentor.name}</h2>
        <p className="text-gray-600 mt-1">{mentor.speciality}</p>

        {/* Push Button to bottom */}
        <div className="mt-auto pt-4">
          <Link
            to={`/about/mentors/${mentor.id}`}
            className="text-orange-500 font-medium hover:underline"
          >
            View Profile →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MentorCard;
