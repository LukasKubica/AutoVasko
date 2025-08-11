import { Star, CheckCircle } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { reviews, summaryReview } from "@/data/reviews";

export default function ReviewsSection() {
  const handleWriteReview = () => {
    window.open('https://maps.app.goo.gl/Tnv6MdQXt9GoVAtz9', '_blank');
  };

  const handleViewAllReviews = () => {
    window.open('https://maps.app.goo.gl/Tnv6MdQXt9GoVAtz9', '_blank');
  };

  return (
    <section id="recenze" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            NAŠE RECENZE
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Přečtěte si skutečné recenze našich zákazníků
          </p>
          
          {/* Google Rating Header */}
          <div className="flex items-center justify-center mb-8">
            <Card className="shadow-md">
              <CardContent className="flex items-center px-6 py-4">
                <FaGoogle className="text-2xl text-blue-500 mr-3" />
                <span className="text-lg font-semibold text-gray-800 mr-2">Vynikající</span>
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-lg font-bold text-gray-800 mr-2">4,9</span>
                <span className="text-gray-600 mr-4">| 158 recenzí</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleWriteReview}
                  className="hover:bg-gray-50"
                >
                  Napsat recenzi
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Summary Review Card */}
          <Card className="bg-blue-100 border-0">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full text-white font-bold mr-3">
                  M
                </div>
                <div className="flex items-center justify-center w-8 h-8 bg-purple-500 rounded-full text-white text-sm font-bold mr-2">
                  L
                </div>
                <div className="flex items-center justify-center w-8 h-8 bg-yellow-500 rounded-full text-white text-sm font-bold">
                  A
                </div>
                <FaGoogle className="text-blue-500 ml-auto text-lg" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">{summaryReview.title}</h4>
              <p className="text-sm text-gray-600 mb-4">{summaryReview.subtitle}</p>
              <p className="text-sm text-gray-700">
                {summaryReview.text}
              </p>
            </CardContent>
          </Card>

          {/* Individual Review Cards */}
          {reviews.slice(0, 8).map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {review.avatar ? (
                    <div className="w-10 h-10 rounded-full mr-3 overflow-hidden">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`flex items-center justify-center w-10 h-10 ${review.backgroundColor || 'bg-gray-600'} rounded-full text-white font-bold mr-3`}>
                      {review.initials}
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <FaGoogle className="text-blue-500 ml-auto text-lg" />
                </div>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  {review.verified && (
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {review.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button 
            onClick={handleViewAllReviews}
            size="lg"
            className="bg-primary hover:bg-primary/90"
          >
            <FaGoogle className="w-4 h-4 mr-2" />
            Zobrazit všechny recenze na Google
          </Button>
        </div>
      </div>
    </section>
  );
}
