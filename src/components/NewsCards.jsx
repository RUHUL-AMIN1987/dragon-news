import { Star, Eye, Share2 } from "lucide-react";
import { CiBookmark } from "react-icons/ci";

const NewsCard = ({ news }) => {
  const { title, author, thumbnail_url, rating, total_view, details } = news;

  const formattedDate = new Date(author.published_date)
    .toISOString()
    .split("T")[0];

  return (
    <div className="bg-white shadow-sm md:shadow-md rounded-2xl overflow-hidden  border-gray-200 hover:shadow-lg transition-all duration-300 w-full max-w-sm mx-auto sm:max-w-none">
      {/* Author Info */}
      <div className="flex items-center justify-between p-3 sm:p-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <img
            src={author.img}
            alt={author.name}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-800 text-xs sm:text-sm truncate">
              {author.name}
            </h3>
            <p className="text-gray-500 text-xs truncate">{formattedDate}</p>
          </div>
        </div>
        <CiBookmark className="text-gray-500 w-4 h-4 sm:w-5 sm:h-5 cursor-pointer hover:text-gray-700 flex-shrink-0 ml-2"/>
        <Share2 className="text-gray-500 w-4 h-4 sm:w-5 sm:h-5 cursor-pointer hover:text-gray-700 flex-shrink-0 ml-2" />
      </div>

      {/* Title */}
      <h2 className="px-3 sm:px-4 pb-2 sm:pb-0 text-sm sm:text-[16px] font-semibold text-gray-900 leading-tight line-clamp-2">
        {title}
      </h2>

      {/* Image */}
      <div className="mt-2 sm:mt-3">
        <img
          src={thumbnail_url}
          alt="thumbnail"
          className="w-full h-72 p-5 sm:h-48 md:h-52 object-cover"
        />
      </div>

      {/* Details */}
      <div className="p-3 sm:p-4">
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 mb-2 sm:mb-1">
          {details}
        </p>
        <button className="text-orange-500 font-semibold text-xs sm:text-sm mt-1 hover:underline inline-block">
          Read More
        </button>

        {/* Footer */}
        <div className="flex items-center justify-between mt-3 sm:mt-4 text-xs sm:text-sm text-gray-600 pt-2 sm:pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-orange-500">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
            <span>{rating.number}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-right">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;