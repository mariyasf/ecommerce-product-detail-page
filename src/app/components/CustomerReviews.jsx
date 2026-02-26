import { Star, ThumbsUp, Verified } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

export function CustomerReviews({ reviews, averageRating, totalReviews, ratingDistribution }) {
  const renderStars = (rating, size = 'sm') => {
    const sizeClass = size === 'lg' ? 'h-5 w-5' : size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`${sizeClass} ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="text-center md:text-left">
            <div className="text-5xl font-bold mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">{renderStars(Math.round(averageRating), 'md')}</div>
            <p className="text-sm text-gray-600">Based on {totalReviews} reviews</p>
          </div>
        </div>
        <div className="space-y-2">
          {ratingDistribution.map((count, index) => {
            const stars = 5 - index;
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm w-8">{stars} ★</span>
                <Progress value={percentage} className="h-2 flex-1" />
                <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="space-y-6 border-t pt-6">
        <h3 className="text-xl font-semibold">Customer Reviews</h3>
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-6 last:border-0">
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={review.avatar} alt={review.author} />
                  <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">{review.author}</span>
                    {review.verified && (
                      <div className="flex items-center gap-1 text-green-600 text-sm">
                        <Verified className="h-4 w-4" /><span>Verified Purchase</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {renderStars(review.rating, 'sm')}
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  {review.title && <h4 className="font-semibold">{review.title}</h4>}
                  <p className="text-gray-700 leading-relaxed">{review.content}</p>
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 pt-2">
                      {review.images.map((image, idx) => (
                        <img key={idx} src={image} alt={`Review image ${idx + 1}`} className="w-20 h-20 object-cover rounded-lg border" />
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 pt-2">
                    <Button variant="ghost" size="sm" className="gap-2"><ThumbsUp className="h-4 w-4" />Helpful ({review.helpful})</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full">Load More Reviews</Button>
      </div>
    </div>
  );
}
