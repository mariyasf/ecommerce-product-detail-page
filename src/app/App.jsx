import { useState } from 'react';
import { Heart, Share2, ShoppingCart, Star, Truck, RefreshCcw, Shield } from 'lucide-react';
import { ProductImageGallery } from './components/ProductImageGallery';
import { ProductOptions } from './components/ProductOptions';
import { CustomerReviews } from './components/CustomerReviews';
import { RelatedProducts } from './components/RelatedProducts';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';

export default function App() {
  const [isFavorite, setIsFavorite] = useState(false);

  const product = {
    id: '1',
    name: 'Premium Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    subcategory: 'Audio & Headphones',
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    inStock: true,
    sku: 'WH-1000XM5-B',
    brand: 'TechSound Pro',
    rating: 4.8,
    totalReviews: 1847,
    images: [
      'https://images.unsplash.com/photo-1765279339828-bb765f3631c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwd2lyZWxlc3MlMjBoZWFkcGhvbmVzJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzcyMTEzNDc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1771919344865-1e404676457f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYXNoaW9uJTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzcyMTEzNDc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1770981667079-d59bbacc0739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBiZWF1dHklMjBwcm9kdWN0fGVufDF8fHx8MTc3MjExMzQ3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1580172275194-9d530aad3759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNuZWFrZXJzJTIwZm9vdHdlYXJ8ZW58MXx8fHwxNzcyMTEzNDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Experience exceptional sound quality with our premium wireless headphones featuring industry-leading noise cancellation technology. Perfect for music lovers, travelers, and professionals who demand the best audio experience.',
    features: [
      'Advanced Active Noise Cancellation (ANC)',
      '30-hour battery life with quick charge',
      'Premium sound quality with custom drivers',
      'Multi-point Bluetooth connectivity',
      'Touch controls and voice assistant support',
      'Foldable design with premium carrying case',
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '4Hz - 40kHz',
      'Bluetooth Version': '5.3',
      'Battery Life': 'Up to 30 hours',
      'Charging Time': '3.5 hours (Quick Charge: 10 min = 5 hours)',
      'Weight': '250g',
      'Connectivity': 'Bluetooth, 3.5mm cable',
      'Included': 'Carrying case, USB-C cable, Audio cable',
    },
  };

  const productOptions = [
    { name: 'Color', values: ['Black', 'White', 'Navy', 'Beige'], type: 'color' },
    { name: 'Warranty', values: ['Standard (1 Year)', 'Extended (2 Years)', 'Premium (3 Years)'], type: 'text' },
  ];

  const reviews = [
    { id: '1', author: 'Sarah Johnson', rating: 5, date: 'February 15, 2026', verified: true, title: 'Best headphones I\'ve ever owned!', content: 'The noise cancellation is absolutely incredible. I use these daily for work and travel, and they\'ve completely changed my listening experience. The battery life is outstanding, and the sound quality is crystal clear.', helpful: 234 },
    { id: '2', author: 'Michael Chen', rating: 4, date: 'February 10, 2026', verified: true, title: 'Great quality, minor comfort issue', content: 'Sound quality is top-notch and the ANC works perfectly. Only giving 4 stars because they feel slightly tight after wearing for 3+ hours. Otherwise, these are fantastic headphones worth every penny.', helpful: 156 },
    { id: '3', author: 'Emma Rodriguez', rating: 5, date: 'February 5, 2026', verified: true, title: 'Perfect for travel and work', content: 'I\'ve used these on multiple flights and in noisy office environments. The noise cancellation is a game-changer. Battery lasts forever, and the quick charge feature is incredibly convenient.', helpful: 98 },
  ];

  const relatedProducts = [
    { id: '2', name: 'Wireless Earbuds Pro', price: 149.99, originalPrice: 199.99, image: 'https://images.unsplash.com/photo-1770981667079-d59bbacc0739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBiZWF1dHklMjBwcm9kdWN0fGVufDF8fHx8MTc3MjExMzQ3OXww&ixlib=rb-4.1.0&q=80&w=1080', rating: 4.6, reviews: 892, badge: 'Bestseller' },
    { id: '3', name: 'Premium Headphone Stand', price: 39.99, image: 'https://images.unsplash.com/photo-1758995116121-60090f17ae20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwamV3ZWxyeSUyMGdvbGR8ZW58MXx8fHwxNzcyMTEzNDgwfDA&ixlib=rb-4.1.0&q=80&w=1080', rating: 4.4, reviews: 445 },
    { id: '4', name: 'Audio Cable Premium', price: 24.99, image: 'https://images.unsplash.com/photo-1580172275194-9d530aad3759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNuZWFrZXJzJTIwZm9vdHdlYXJ8ZW58MXx8fHwxNzcyMTEzNDgwfDA&ixlib=rb-4.1.0&q=80&w=1080', rating: 4.7, reviews: 234 },
    { id: '5', name: 'Portable Speaker', price: 79.99, originalPrice: 99.99, image: 'https://images.unsplash.com/photo-1771919344865-1e404676457f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYXNoaW9uJTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzcyMTEzNDc5fDA&ixlib=rb-4.1.0&q=80&w=1080', rating: 4.5, reviews: 567, badge: 'New' },
  ];

  const renderStars = (rating) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`h-4 w-4 ${star <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">ShopHub</div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon"><Heart className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><ShoppingCart className="h-5 w-5" /></Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">{product.category}</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{product.subcategory}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div>
            <ProductImageGallery images={product.images} productName={product.name} />
          </div>
          <div className="space-y-6">
            <div className="text-sm text-gray-600">{product.brand}</div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-3">
                {renderStars(product.rating)}
                <span className="font-medium">{product.rating}</span>
                <span className="text-gray-500">({product.totalReviews} reviews)</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                  <Badge variant="destructive" className="text-sm">{product.discount}% OFF</Badge>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <Badge variant="outline" className="text-green-600 border-green-600">In Stock</Badge>
              ) : (
                <Badge variant="outline" className="text-red-600 border-red-600">Out of Stock</Badge>
              )}
              <span className="text-sm text-gray-500">SKU: {product.sku}</span>
            </div>
            <Separator />
            <div><p className="text-gray-700 leading-relaxed">{product.description}</p></div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-3">Key Features:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Separator />
            <ProductOptions options={productOptions} />
            <Separator />
            <div className="space-y-3">
              <Button size="lg" className="w-full gap-2"><ShoppingCart className="h-5 w-5" />Add to Cart</Button>
              <Button size="lg" variant="outline" className="w-full">Buy Now</Button>
              <div className="flex gap-3">
                <Button variant="outline" size="lg" className="flex-1 gap-2" onClick={() => setIsFavorite(!isFavorite)}>
                  <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  {isFavorite ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" size="lg" className="flex-1 gap-2"><Share2 className="h-5 w-5" />Share</Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center"><Truck className="h-8 w-8 mx-auto mb-2 text-gray-600" /><p className="text-xs font-medium">Free Shipping</p><p className="text-xs text-gray-500">On orders $50+</p></div>
              <div className="text-center"><RefreshCcw className="h-8 w-8 mx-auto mb-2 text-gray-600" /><p className="text-xs font-medium">Easy Returns</p><p className="text-xs text-gray-500">30-day policy</p></div>
              <div className="text-center"><Shield className="h-8 w-8 mx-auto mb-2 text-gray-600" /><p className="text-xs font-medium">Secure Payment</p><p className="text-xs text-gray-500">100% protected</p></div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black">Description</TabsTrigger>
              <TabsTrigger value="specifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black">Specifications</TabsTrigger>
              <TabsTrigger value="shipping" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black">Shipping & Returns</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>
                <h3 className="text-xl font-semibold mb-3">What's in the Box</h3>
                <ul className="space-y-2 mb-6">
                  <li>Premium Wireless Headphones</li><li>Premium Carrying Case</li><li>USB-C Charging Cable</li><li>3.5mm Audio Cable</li><li>Quick Start Guide</li><li>Warranty Card</li>
                </ul>
                <h3 className="text-xl font-semibold mb-3">Perfect For</h3>
                <p className="text-gray-700 leading-relaxed">Whether you're commuting, working from home, traveling, or just enjoying your favorite music, these headphones deliver exceptional performance in any situation.</p>
              </div>
            </TabsContent>
            <TabsContent value="specifications" className="mt-6">
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex py-3 border-b"><span className="font-medium w-1/2">{key}:</span><span className="text-gray-700 w-1/2">{value}</span></div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="shipping" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="shipping"><AccordionTrigger>Shipping Information</AccordionTrigger><AccordionContent><div className="space-y-3 text-gray-700"><p>We offer multiple shipping options.</p><ul className="list-disc pl-5 space-y-2"><li><strong>Standard (5-7 days):</strong> Free on orders over $50</li><li><strong>Express (2-3 days):</strong> $9.99</li><li><strong>Next Day:</strong> $19.99</li></ul></div></AccordionContent></AccordionItem>
                <AccordionItem value="returns"><AccordionTrigger>Returns & Exchanges</AccordionTrigger><AccordionContent><div className="space-y-3 text-gray-700"><p>30-Day Return Policy. Free returns. Full refund within 5-7 business days.</p></div></AccordionContent></AccordionItem>
                <AccordionItem value="warranty"><AccordionTrigger>Warranty Information</AccordionTrigger><AccordionContent><div className="space-y-3 text-gray-700"><p>Standard 1 year warranty. Extended warranty available at checkout.</p></div></AccordionContent></AccordionItem>
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mb-16">
          <CustomerReviews reviews={reviews} averageRating={product.rating} totalReviews={product.totalReviews} ratingDistribution={[145, 78, 45, 123, 1456]} />
        </div>
        <div><RelatedProducts products={relatedProducts} /></div>
      </main>

      <footer className="border-t mt-16 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div><h3 className="font-bold mb-4">ShopHub</h3><p className="text-sm text-gray-600">Your trusted destination for quality products.</p></div>
            <div><h4 className="font-semibold mb-4">Shop</h4><ul className="space-y-2 text-sm text-gray-600"><li>New Arrivals</li><li>Best Sellers</li><li>Sale</li><li>Categories</li></ul></div>
            <div><h4 className="font-semibold mb-4">Support</h4><ul className="space-y-2 text-sm text-gray-600"><li>Contact Us</li><li>FAQs</li><li>Shipping Info</li><li>Returns</li></ul></div>
            <div><h4 className="font-semibold mb-4">Company</h4><ul className="space-y-2 text-sm text-gray-600"><li>About Us</li><li>Careers</li><li>Privacy Policy</li><li>Terms of Service</li></ul></div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">© 2026 ShopHub. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
