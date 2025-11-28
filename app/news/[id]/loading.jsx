export default function Loading() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          {/* Skeleton Loader with Animation */}
          <div className="animate-pulse">
            {/* Breadcrumb skeleton */}
            <div className="h-4 bg-gray-200 rounded w-48 mb-6"></div>
            
            {/* Category badge skeleton */}
            <div className="h-6 bg-gray-200 rounded w-20 mb-4"></div>
            
            {/* Title skeleton */}
            <div className="space-y-3 mb-6">
              <div className="h-8 bg-gray-200 rounded w-full"></div>
              <div className="h-8 bg-gray-200 rounded w-5/6"></div>
            </div>
            
            {/* Meta info skeleton */}
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-200">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>
            
            {/* Social buttons skeleton */}
            <div className="flex gap-3 mb-6 pb-6 border-b border-gray-200">
              <div className="h-4 bg-gray-200 rounded w-16"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
            
            {/* Image skeleton */}
            <div className="h-64 sm:h-96 bg-gray-200 rounded-lg mb-8"></div>
            
            {/* Content skeleton */}
            <div className="space-y-4 mb-8">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              
              <div className="h-6 bg-gray-200 rounded w-48 mt-6 mb-3"></div>
              
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-3/6"></div>
            </div>
            
            {/* Tags skeleton */}
            <div className="flex gap-2 pt-6 border-t border-gray-200">
              <div className="h-8 bg-gray-200 rounded-full w-20"></div>
              <div className="h-8 bg-gray-200 rounded-full w-24"></div>
              <div className="h-8 bg-gray-200 rounded-full w-28"></div>
            </div>
          </div>
        </div>

        {/* Related articles skeleton */}
        <section className="mt-12">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
                <div className="h-40 bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
