import Image from "next/image";
import { heroStory, topStories, latestNews, trendingTopics } from "../data/mockNews";
import { TrendingUp, Clock, Eye, Share2, Bookmark, ChevronRight, Play } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-gray-50">
      {/* Breaking news ticker */}
      <div className="bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-10">
            <div className="px-4 py-1.5 bg-red-700 font-bold text-xs uppercase mr-4 flex-shrink-0">
              Breaking
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="animate-scroll whitespace-nowrap text-sm">
                <span className="inline-block mx-8">
                  ● Parliament passes major reform bill
                </span>
                <span className="inline-block mx-8">
                  ● Sensex hits new record high
                </span>
                <span className="inline-block mx-8">
                  ● Heavy rainfall alert for North India
                </span>
                <span className="inline-block mx-8">
                  ● Parliament passes major reform bill
                </span>
                <span className="inline-block mx-8">
                  ● Sensex hits new record high
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Hero + Top stories */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero story */}
            <article className="group cursor-pointer bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-64 sm:h-80 lg:h-[450px] overflow-hidden">
                <Image
                  src={heroStory.image}
                  alt={heroStory.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 text-xs font-bold uppercase bg-blue-600 text-white rounded-md shadow-lg">
                    {heroStory.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-3 text-white drop-shadow-lg">
                    {heroStory.title}
                  </h1>
                  <p className="text-gray-100 text-base leading-relaxed mb-3 line-clamp-2">
                    {heroStory.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-200">
                    <span className="font-medium">{heroStory.author}</span>
                    <span className="mx-2">•</span>
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    <span>{heroStory.date}</span>
                    <span className="mx-2">•</span>
                    <span>{heroStory.readTime}</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Top 3 stories grid */}
            <div className="grid sm:grid-cols-3 gap-4">
              {topStories.map((story) => (
                <article key={story.id} className="group cursor-pointer bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <div className="mb-2">
                      <span className="text-xs font-bold text-blue-600 uppercase">
                        {story.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-3">
                      {story.title}
                    </h3>
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>{story.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Opinion Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-blue-600">
                <h2 className="text-xl font-bold flex items-center">
                  Opinion
                </h2>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center">
                  View All <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
              <div className="space-y-4">
                <article className="flex gap-4 group cursor-pointer pb-4 border-b border-gray-200 last:border-0">
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src="/images/tech1.jpeg"
                      alt="Opinion"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-base leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                      Why India's Digital Push Needs Stronger Privacy Laws
                    </h4>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      As technology advances, protecting citizen data becomes paramount for democratic values.
                    </p>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="font-medium">By Editorial Team</span>
                      <span className="mx-2">•</span>
                      <span>2 hours ago</span>
                    </div>
                  </div>
                </article>
                <article className="flex gap-4 group cursor-pointer">
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src="/images/business1.jpeg"
                      alt="Opinion"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-base leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                      Markets Are Optimistic, But Risks Still Remain
                    </h4>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      Despite recent gains, investors should remain cautious about global uncertainties.
                    </p>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="font-medium">By Guest Columnist</span>
                      <span className="mx-2">•</span>
                      <span>4 hours ago</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Videos Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-red-600">
                <h2 className="text-xl font-bold flex items-center">
                  <Play className="w-5 h-5 mr-2 text-red-600" />
                  Videos
                </h2>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center">
                  View All <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <article className="group cursor-pointer">
                  <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                    <Image
                      src="/images/sports1.jpeg"
                      alt="Video"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                      5:32
                    </div>
                  </div>
                  <h4 className="font-bold text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                    Match Highlights: India's Stunning Victory
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Eye className="w-3 h-3 mr-1" />
                    <span>2.4M views</span>
                  </div>
                </article>
                <article className="group cursor-pointer">
                  <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                    <Image
                      src="/images/tech2.jpeg"
                      alt="Video"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                      8:15
                    </div>
                  </div>
                  <h4 className="font-bold text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                    Tech Explained: New AI Features Demo
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Eye className="w-3 h-3 mr-1" />
                    <span>1.8M views</span>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6">
            {/* Trending topics */}
            <div className="bg-white rounded-lg shadow-sm p-5">
              <h2 className="text-lg font-bold mb-4 flex items-center pb-3 border-b border-gray-200">
                <TrendingUp className="w-5 h-5 mr-2 text-red-500" />
                Trending Now
              </h2>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium bg-gray-50 hover:bg-blue-50 hover:text-blue-600 border border-gray-200 rounded-lg transition-all flex items-center justify-between group"
                  >
                    <span className="flex items-center">
                      <span className="w-6 h-6 rounded-full bg-gray-200 text-xs flex items-center justify-center mr-3 font-bold text-gray-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {index + 1}
                      </span>
                      {topic}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                  </button>
                ))}
              </div>
            </div>

            {/* Must Read */}
            <div className="bg-white rounded-lg shadow-sm p-5">
              <h2 className="text-lg font-bold mb-4 pb-3 border-b border-gray-200">
                Must Read
              </h2>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((item) => (
                  <article key={item} className="group cursor-pointer pb-4 border-b border-gray-100 last:border-0">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl font-bold text-gray-300 leading-none">
                        {item}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm leading-snug mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item === 1 && "Government Announces New Education Policy Reform"}
                          {item === 2 && "Stock Market Hits All-Time High Amid Rally"}
                          {item === 3 && "Monsoon Expected to Arrive Early This Year"}
                          {item === 4 && "Tech Giants Announce Major India Investments"}
                        </h4>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>{item} hours ago</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Newsletter subscription */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white shadow-lg">
              <h3 className="text-lg font-bold mb-2">📧 Daily Newsletter</h3>
              <p className="text-sm text-blue-100 mb-4">
                Get top stories delivered to your inbox every morning
              </p>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-lg text-gray-900 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="w-full px-4 py-2.5 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-sm">
                Subscribe Now
              </button>
              <p className="text-xs text-blue-200 mt-3 text-center">
                Join 2M+ subscribers
              </p>
            </div>

            {/* Ad placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-gray-300 shadow-sm">
              <div className="text-center text-gray-500">
                <div className="text-sm font-semibold">ADVERTISEMENT</div>
                <div className="text-xs mt-1">300 x 250</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Latest news section */}
        <section className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-gray-900">
            <h2 className="text-2xl font-bold">Latest News</h2>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestNews.map((article) => (
              <article key={article.id} className="group cursor-pointer">
                <div className="relative h-48 overflow-hidden rounded-lg mb-3">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button className="p-1.5 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Bookmark className="w-3.5 h-3.5 text-gray-700" />
                    </button>
                    <button className="p-1.5 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Share2 className="w-3.5 h-3.5 text-gray-700" />
                    </button>
                  </div>
                </div>
                <div className="mb-2">
                  <span className="text-xs font-bold text-blue-600 uppercase">
                    {article.category}
                  </span>
                </div>
                <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Eye className="w-3 h-3 mr-1" />
                    <span>1.2K</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Web Stories Section */}
        <section className="mt-8 bg-gradient-to-r from-grey-300 to-pink-600 rounded-lg shadow-lg p-6 text-black">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold"> Web Stories</h2>
            <button className="px-4 py-2 bg-white text-black-600 font-semibold rounded-full text-sm hover:bg-gray-100 transition-colors">
              View All Stories
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={`/images/${item % 2 === 0 ? 'business1' : 'tech1'}.jpeg`}
                    alt="Story"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-xs font-bold text-white line-clamp-2">
                      {item === 1 && "Top 10 Tech Trends"}
                      {item === 2 && "Budget Tips 2025"}
                      {item === 3 && "Health & Fitness"}
                      {item === 4 && "Travel Destinations"}
                      {item === 5 && "Food & Recipes"}
                      {item === 6 && "Career Advice"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
