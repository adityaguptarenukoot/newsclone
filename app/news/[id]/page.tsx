import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, User, Share2, Bookmark, Facebook, Twitter, Eye, Home } from "lucide-react";

// Mock data - all articles
const allArticles = [
  {
    id: 1,
    title: "Parliament Session: Major Infrastructure Bill Passed Amid Opposition Walkout",
    category: "India",
    image: "/images/business1.jpeg",
    content: `
      <p>New Delhi: The Lok Sabha today passed a landmark infrastructure development bill aimed at modernizing transport networks across the country, despite strong protests from opposition parties who staged a walkout.</p>
      
      <p>The Infrastructure Development and Modernization Bill 2025 received 287 votes in favor, with the opposition staging a walkout before the voting commenced. The bill allocates ₹10 lakh crore for the development of highways, railways, and metro projects across major cities.</p>
      
      <h2>Key Highlights of the Bill</h2>
      <ul>
        <li>₹4 lakh crore for highway development</li>
        <li>₹3 lakh crore for railway modernization</li>
        <li>₹2 lakh crore for metro projects in tier-2 cities</li>
        <li>₹1 lakh crore for port and airport infrastructure</li>
      </ul>
      
      <p>Union Transport Minister addressed the house, stating that this bill would create millions of jobs and significantly improve connectivity across the nation. The minister emphasized that the government remains committed to making India a global logistics hub by 2030.</p>
      
      <p>Opposition parties criticized the bill for lack of consultation with state governments and raised concerns about environmental impact assessments. They demanded that the bill be sent to a standing committee for detailed review.</p>
      
      <p>The bill will now be tabled in the Rajya Sabha for approval before receiving presidential assent.</p>
    `,
    author: "Rajesh Kumar",
    date: "Nov 28, 2025",
    readTime: "5 min read",
    views: "15.2K",
    publishedAt: "2025-11-28T10:30:00Z",
  },
  {
    id: 2,
    title: "Sensex Surges 850 Points as IT Stocks Lead Rally",
    category: "Business",
    image: "/images/business1.jpeg",
    content: `
      <p>Mumbai: Indian stock markets witnessed a strong rebound on Thursday with the BSE Sensex surging 850 points to close at 82,450, driven by gains in technology and banking sectors.</p>
      
      <p>The rally was led by major IT companies following positive quarterly results and optimistic guidance for the upcoming quarters. Banking stocks also contributed significantly to the gains.</p>
      
      <h2>Market Performance</h2>
      <p>The NSE Nifty climbed 265 points to close at 24,890. Market breadth was positive with 2,145 stocks advancing against 1,023 declining stocks on the BSE.</p>
      
      <p>Analysts attribute the rally to strong domestic institutional buying and positive global cues. Foreign institutional investors also turned net buyers after three consecutive days of selling.</p>
      
      <h2>Top Gainers</h2>
      <ul>
        <li>TCS: +4.5%</li>
        <li>Infosys: +3.8%</li>
        <li>HDFC Bank: +2.9%</li>
        <li>ICICI Bank: +2.5%</li>
      </ul>
      
      <p>Market experts suggest that the positive momentum could continue if the IT sector maintains its growth trajectory and global markets remain stable.</p>
    `,
    author: "Priya Sharma",
    date: "Nov 28, 2025",
    readTime: "4 min read",
    views: "12.8K",
    publishedAt: "2025-11-28T11:15:00Z",
  },
  {
    id: 3,
    title: "India Launches New AI Research Center in Bangalore",
    category: "Technology",
    image: "/images/tech1.jpeg",
    content: `
      <p>Bangalore: The Government of India today inaugurated a state-of-the-art Artificial Intelligence Research Center in Bangalore with an investment of ₹5,000 crore.</p>
      
      <p>The center will focus on cutting-edge research in machine learning, deep learning, natural language processing, and computer vision. It aims to position India as a global leader in AI innovation.</p>
      
      <h2>Center Features</h2>
      <ul>
        <li>Advanced computing infrastructure with 10,000 GPUs</li>
        <li>Collaboration with top global universities</li>
        <li>Focus on healthcare, agriculture, and education AI applications</li>
        <li>Incubation facilities for AI startups</li>
      </ul>
      
      <p>The Minister of Electronics and IT stated that this initiative will create over 50,000 high-skilled jobs and contribute significantly to India's digital economy.</p>
    `,
    author: "Amit Verma",
    date: "Nov 28, 2025",
    readTime: "3 min read",
    views: "18.5K",
    publishedAt: "2025-11-28T09:45:00Z",
  },
  {
    id: 4,
    title: "Indian Cricket Team Wins Series 3-1",
    category: "Sports",
    image: "/images/tech1.jpeg",
    content: `
      <p>Mumbai: India clinched the Test series against Australia with a commanding 3-1 victory, with Virat Kohli's masterful century in the final match sealing the win.</p>
      
      <p>Kohli's unbeaten 148 runs in the second innings helped India chase down a target of 285 runs with 5 wickets in hand. This victory marks India's third consecutive series win against Australia on home soil.</p>
      
      <h2>Series Highlights</h2>
      <ul>
        <li>Virat Kohli: 512 runs in 7 innings</li>
        <li>Jasprit Bumrah: 28 wickets in 4 matches</li>
        <li>Rohit Sharma: 2 centuries</li>
        <li>R Ashwin: 22 wickets</li>
      </ul>
      
      <p>The captain praised the team's fighting spirit and consistency throughout the series. The win strengthens India's position in the World Test Championship standings.</p>
    `,
    author: "Sports Desk",
    date: "Nov 27, 2025",
    readTime: "4 min read",
    views: "25.3K",
    publishedAt: "2025-11-27T18:30:00Z",
  },
  {
    id: 5,
    title: "Heavy Rainfall Alert Issued for Northern States",
    category: "India",
    image: "/images/weather.jpeg",
    content: `
      <p>New Delhi: The India Meteorological Department (IMD) has issued a heavy to very heavy rainfall alert for Punjab, Haryana, and Himachal Pradesh over the next 48 hours.</p>
      
      <p>The weather system is expected to bring widespread rain across northern India, with some areas likely to receive over 100mm of rainfall in 24 hours.</p>
      
      <h2>States Affected</h2>
      <ul>
        <li>Punjab: Orange alert</li>
        <li>Haryana: Orange alert</li>
        <li>Himachal Pradesh: Red alert</li>
        <li>Uttarakhand: Yellow alert</li>
      </ul>
      
      <p>Authorities have advised people to stay indoors and avoid travel unless absolutely necessary. Schools in several districts have been closed as a precautionary measure.</p>
    `,
    author: "News Desk",
    date: "2 hours ago",
    readTime: "3 min read",
    views: "8.7K",
    publishedAt: "2025-11-28T10:00:00Z",
  },
  {
    id: 6,
    title: "UN Climate Summit: India Commits to Net Zero by 2070",
    category: "World",
    image: "/images/world1.jpeg",
    content: `
      <p>Dubai: At the UN Climate Summit, India's Prime Minister announced the country's commitment to achieving net-zero carbon emissions by 2070, along with ambitious renewable energy targets.</p>
      
      <p>The announcement was welcomed by global leaders and environmental organizations as a significant step towards combating climate change.</p>
      
      <h2>Key Commitments</h2>
      <ul>
        <li>500 GW renewable energy capacity by 2030</li>
        <li>50% reduction in carbon intensity by 2030</li>
        <li>Investment of $1 trillion in green energy</li>
        <li>Large-scale afforestation program</li>
      </ul>
      
      <p>India emphasized that developed nations must provide adequate climate finance and technology transfer to support developing countries in their transition to clean energy.</p>
    `,
    author: "International Desk",
    date: "3 hours ago",
    readTime: "5 min read",
    views: "14.2K",
    publishedAt: "2025-11-28T09:00:00Z",
  },
  {
    id: 7,
    title: "Startup Funding Reaches Record High in Q4 2025",
    category: "Business",
    image: "/images/business2.jpeg",
    content: `
      <p>Bangalore: Indian startups raised a record $8 billion in funding during Q4 2025, with fintech and e-commerce sectors leading the investment surge.</p>
      
      <p>The quarter saw 15 new unicorns being created, taking India's total unicorn count to 125. Investors showed strong confidence in India's digital economy and consumption growth story.</p>
      
      <h2>Top Sectors</h2>
      <ul>
        <li>Fintech: $3.2 billion</li>
        <li>E-commerce: $2.1 billion</li>
        <li>SaaS: $1.5 billion</li>
        <li>Edtech: $0.9 billion</li>
      </ul>
      
      <p>Industry experts predict that 2026 will be another strong year for startup funding, driven by strong fundamentals and growing investor interest.</p>
    `,
    author: "Business Bureau",
    date: "4 hours ago",
    readTime: "4 min read",
    views: "11.5K",
    publishedAt: "2025-11-28T08:00:00Z",
  },
  {
    id: 8,
    title: "New 5G Spectrum Auction Generates ₹1.5 Lakh Crore",
    category: "Technology",
    image: "/images/tech2.jpeg",
    content: `
      <p>New Delhi: The government's latest 5G spectrum auction concluded with bids totaling ₹1.5 lakh crore, as telecom operators competed aggressively for premium frequency bands in major cities.</p>
      
      <p>All three major telecom operators participated actively, with highest bids received for metro circles including Delhi, Mumbai, and Bangalore.</p>
      
      <h2>Auction Results</h2>
      <ul>
        <li>Total spectrum sold: 85%</li>
        <li>Premium bands: 3.5 GHz and 26 GHz</li>
        <li>Metro circles: 100% sold</li>
        <li>Duration: 20 years</li>
      </ul>
      
      <p>Telecom Minister stated that this will significantly enhance 5G coverage and enable faster rollout of advanced services across the country.</p>
    `,
    author: "Tech Reporter",
    date: "5 hours ago",
    readTime: "3 min read",
    views: "9.8K",
    publishedAt: "2025-11-28T07:00:00Z",
  },
];

// Server Component
export default async function ArticlePage({ params }) {
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const article = allArticles.find(a => a.id === parseInt(params.id));

  if (!article) {
    notFound();
  }

  const relatedArticles = allArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 flex items-center gap-1">
            <Home className="w-4 h-4" />
            Home
          </Link>
          <span>/</span>
          <Link href={`/${article.category.toLowerCase()}`} className="hover:text-blue-600">
            {article.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900">Article</span>
        </nav>

        <article className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <div className="mb-4">
            <span className="px-3 py-1.5 text-xs font-bold uppercase bg-blue-600 text-white rounded">
              {article.category}
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.date}</span>
            </div>
            <span>{article.readTime}</span>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{article.views} views</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
            <span className="text-sm font-semibold text-gray-700">Share:</span>
            <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
              <Facebook className="w-4 h-4" />
            </button>
            <button className="p-2 bg-blue-400 text-white rounded-full hover:bg-blue-500 transition-colors">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors ml-auto">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          <div className="relative h-64 sm:h-96 lg:h-[500px] rounded-lg overflow-hidden mb-8">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div 
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200">
            <span className="text-sm font-semibold text-gray-700">Tags:</span>
            <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 cursor-pointer">
              {article.category}
            </span>
            <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 cursor-pointer">
              India
            </span>
            <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 cursor-pointer">
              Breaking News
            </span>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link key={related.id} href={`/news/${related.id}`} className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-bold text-blue-600 uppercase mb-2 block">
                      {related.category}
                    </span>
                    <h3 className="font-bold text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-xs text-gray-500">{related.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// Generate static params
export async function generateStaticParams() {
  return allArticles.map((article) => ({
    id: article.id.toString(),
  }));
}

// Metadata for SEO
export async function generateMetadata({ params }) {
  const article = allArticles.find(a => a.id === parseInt(params.id));
  
  if (!article) {
    return {
      title: 'Article Not Found | Hindustan Times',
    };
  }

  return {
    title: `${article.title} | Hindustan Times`,
    description: article.content.substring(0, 160).replace(/<[^>]*>/g, ''),
    openGraph: {
      title: article.title,
      description: article.content.substring(0, 160).replace(/<[^>]*>/g, ''),
      images: [article.image],
      type: 'article',
    },
  };
}
