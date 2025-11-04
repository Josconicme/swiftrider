import React, { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Card, CardContent } from "./components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { 
  FaPhone, 
  FaWhatsapp, 
  FaMapMarkerAlt, 
  FaStar, 
  FaMotorcycle, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram,
  FaClock,
  FaShieldAlt,
  FaMoneyBillWave,
  FaTruck,
  FaUserFriends,
  FaCheckCircle,
  FaEnvelope,
  FaCalendarAlt
} from "react-icons/fa";

const DispatchLandingPage = () => {
  const [formStep, setFormStep] = useState(1);
  const [showPriceEstimate, setShowPriceEstimate] = useState(false);
  const [showBookingConfirmation, setShowBookingConfirmation] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setShowBookingConfirmation(true);
  };

  const calculateEstimate = () => {
    setShowPriceEstimate(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navigation Bar */}
      <nav className={`text-white p-4 shadow-md sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900 backdrop-blur-md shadow-lg' : 'bg-blue-700'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FaMotorcycle className="text-2xl" />
            <span className="font-bold text-xl">SwiftRider</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#services" className="hover:text-blue-200 transition">Services</a>
            <a href="#pricing" className="hover:text-blue-200 transition">Pricing</a>
            <a href="#testimonials" className="hover:text-blue-200 transition">Testimonials</a>
            <a href="#booking" className="hover:text-blue-200 transition">Book Now</a>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-500 hover:bg-green-600">
              <FaPhone className="mr-2" /> Call
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <FaWhatsapp className="mr-2" /> WhatsApp
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <Badge className="mb-4 bg-yellow-500 text-white">Available 24/7</Badge>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Fast & Reliable Delivery Services 🚀</h1>
          <p className="mt-4 text-xl md:max-w-2xl mx-auto">We deliver food, documents, and packages swiftly within your city. Just a click away from getting what you need, when you need it.</p>
          <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
            <Button className="bg-white text-blue-700 hover:bg-blue-100 text-lg px-8 py-6 rounded-full shadow-lg flex items-center">
              <FaPhone className="mr-2" /> Call Now
            </Button>
            <Button className="bg-green-500 hover:bg-green-600 text-lg px-8 py-6 rounded-full shadow-lg flex items-center">
              <FaWhatsapp className="mr-2" /> WhatsApp Us
            </Button>
          </div>
          <div className="mt-8 bg-blue-900 bg-opacity-50 p-4 rounded-lg inline-block">
            <div className="flex flex-wrap justify-center items-center gap-4">
              <div className="flex items-center gap-2"><FaClock /> <span>Fast Delivery</span></div>
              <div className="flex items-center gap-2"><FaShieldAlt /> <span>Safe & Secure</span></div>
              <div className="flex items-center gap-2"><FaMoneyBillWave /> <span>Affordable Rates</span></div>
              <div className="flex items-center gap-2"><FaCheckCircle /> <span>100% Reliability</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-8 bg-white shadow-md">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4"><h3 className="text-3xl font-bold text-blue-600">5000+</h3><p className="text-gray-600">Deliveries</p></div>
          <div className="p-4"><h3 className="text-3xl font-bold text-blue-600">98%</h3><p className="text-gray-600">On-Time Rate</p></div>
          <div className="p-4"><h3 className="text-3xl font-bold text-blue-600">20+</h3><p className="text-gray-600">Service Areas</p></div>
          <div className="p-4"><h3 className="text-3xl font-bold text-blue-600">4.9</h3><p className="text-gray-600">Customer Rating</p></div>
        </div>
      </section>

      {/* About Your Rider */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Meet Your Rider</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="w-72 h-96 rounded-lg overflow-hidden shadow-lg">
                <img src="/images/rider-portrait.jpg" alt="Dispatch Rider" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl font-semibold text-blue-700">James Okoro</h3>
              <p className="text-gray-600 mt-2 italic">Your Trusted Delivery Expert</p>
              <p className="mt-4 text-gray-700">
                James has been a professional dispatch rider for over 5 years, delivering thousands of packages with a smile. Based in Lagos, he’s known for his punctuality, friendly demeanor, and deep knowledge of the city’s routes. When he’s not riding, James enjoys photography and exploring new food spots.
              </p>
              <div className="mt-4 flex justify-center md:justify-start gap-2 text-yellow-500">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                <span className="text-gray-600 ml-2">(5.0 Rating)</span>
              </div>
              <Button className="mt-6 bg-blue-600 hover:bg-blue-700">
                <FaWhatsapp className="mr-2" /> Chat with James
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Book a Rider</h3>
              <p className="text-gray-600">Fill out our simple booking form with your delivery details</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Track Your Delivery</h3>
              <p className="text-gray-600">Get real-time updates on your delivery status</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Receive Your Item</h3>
              <p className="text-gray-600">Your package is delivered safely and on time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">What We Deliver</h2>
          <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl mx-auto">From important documents to your favorite meals, we've got you covered with our comprehensive delivery services.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {[
              {icon: <FaTruck className="text-3xl text-blue-600 mb-3" />, service: 'Food Delivery', desc: 'Hot meals delivered fresh'},
              {icon: <FaEnvelope className="text-3xl text-blue-600 mb-3" />, service: 'Documents', desc: 'Secure & confidential'},
              {icon: <FaShieldAlt className="text-3xl text-blue-600 mb-3" />, service: 'Parcels', desc: 'Safe handling guaranteed'},
              {icon: <FaMoneyBillWave className="text-3xl text-blue-600 mb-3" />, service: 'Groceries', desc: 'Fresh from the store'},
              {icon: <FaClock className="text-3xl text-blue-600 mb-3" />, service: 'Rush Delivery', desc: 'For urgent needs'},
              {icon: <FaCalendarAlt className="text-3xl text-blue-600 mb-3" />, service: 'Scheduled', desc: 'Plan ahead deliveries'},
              {icon: <FaUserFriends className="text-3xl text-blue-600 mb-3" />, service: 'Gifts', desc: 'Special occasion delivery'},
              {icon: <FaMotorcycle className="text-3xl text-blue-600 mb-3" />, service: 'Custom Errands', desc: 'Personalized service'}
            ].map((item, idx) => (
              <Card key={idx} className="p-6 bg-white shadow-md hover:shadow-lg transition text-center">
                <CardContent className="flex flex-col items-center">
                  {item.icon}
                  <h3 className="text-lg font-semibold">{item.service}</h3>
                  <p className="text-gray-600 mt-2">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Areas & Pricing */}
      <section id="pricing" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Areas We Cover & Pricing</h2>
          <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl mx-auto">We deliver across major locations with affordable, transparent pricing.</p>
          <Tabs defaultValue="standard" className="mt-10 max-w-3xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="standard">Standard Delivery</TabsTrigger>
              <TabsTrigger value="express">Express Delivery</TabsTrigger>
            </TabsList>
            <TabsContent value="standard">
              <div className="space-y-4">
                {[
                  {area: 'Lagos Mainland', price: '₦1,500', time: '1-2 hours', img: '/images/lagos.jpg'},
                  {area: 'Victoria Island', price: '₦2,000', time: '1-2 hours', img: '/images/victoria-island.jpg'},
                  {area: 'Ikeja', price: '₦1,800', time: '1-2 hours', img: '/images/ikeja.jpg'},
                  {area: 'Lekki', price: '₦2,200', time: '1-2 hours', img: '/images/lekki.jpg'},
                  {area: 'Ajah', price: '₦2,500', time: '2-3 hours', img: '/images/ajah.jpg'}
                ].map((place, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white p-4 shadow-md rounded-lg hover:shadow-lg transition">
                    <div className="w-20 h-20 rounded-lg overflow-hidden">
                      <img src={place.img} alt={place.area} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-semibold flex items-center gap-2">
                        <FaMapMarkerAlt className="text-red-500" /> {place.area}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-gray-600 text-sm">{place.time} delivery time</p>
                        <span className="font-bold text-blue-700">{place.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="express">
              <div className="space-y-4">
                {[
                  {area: 'Lagos Mainland', price: '₦2,500', time: '30-45 mins', img: '/images/lagos.jpg'},
                  {area: 'Victoria Island', price: '₦3,000', time: '30-45 mins', img: '/images/victoria-island.jpg'},
                  {area: 'Ikeja', price: '₦2,800', time: '30-45 mins', img: '/images/ikeja.jpg'},
                  {area: 'Lekki', price: '₦3,200', time: '45-60 mins', img: '/images/lekki.jpg'},
                  {area: 'Ajah', price: '₦3,500', time: '45-60 mins', img: '/images/ajah.jpg'}
                ].map((place, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white p-4 shadow-md rounded-lg hover:shadow-lg transition">
                    <div className="w-20 h-20 rounded-lg overflow-hidden">
                      <img src={place.img} alt={place.area} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-semibold flex items-center gap-2">
                        <FaMapMarkerAlt className="text-red-500" /> {place.area}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-gray-600 text-sm">{place.time} delivery time</p>
                        <span className="font-bold text-green-600">{place.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          <div className="mt-8 text-center">
            <p className="text-gray-600">Need delivery to other areas? Contact us for custom quotes.</p>
            <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
              <FaPhone className="mr-2" /> Contact for Custom Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Real Stories from Our Customers</h2>
          <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl mx-auto">Trusted by hundreds of happy clients across the city. Here's what they have to say.</p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {text: "I needed urgent delivery of my business documents. This service was quick and professional! Will definitely use again.", name: "John Adewale", position: "Business Owner", rating: 5, image: "/images/testimonial1.jpg"},
              {text: "They brought my lunch within 30 minutes! Super fast and reliable. The rider was courteous and professional.", name: "Chioma Okafor", position: "Office Manager", rating: 5, image: "/images/testimonial2.jpg"},
              {text: "I use this service weekly for my small business deliveries. Always on time and very reasonable pricing.", name: "Ahmed Hassan", position: "Shop Owner", rating: 5, image: "/images/testimonial3.jpg"}
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 bg-white shadow-md hover:shadow-xl transition">
                <CardContent className="flex flex-col h-full">
                  <div className="flex-1">
                    <div className="flex justify-center h-20 w-20 rounded-full overflow-hidden mx-auto mb-4">
                      <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="italic text-gray-700 mb-4">"{testimonial.text}"</p>
                    <div className="flex justify-center gap-1 text-yellow-500 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => <FaStar key={i} />)}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-center">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm text-center">{testimonial.position}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button className="bg-blue-600 hover:bg-blue-700">Read More Reviews</Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Why Choose Our Service</h2>
          <p className="mt-4 text-lg text-center max-w-2xl mx-auto opacity-90">We pride ourselves on going above and beyond for every delivery.</p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {icon: <FaClock className="text-4xl text-white mb-4" />, title: "Speed & Punctuality", desc: "We understand that time matters. Our riders are trained to navigate efficiently for prompt deliveries."},
              {icon: <FaShieldAlt className="text-4xl text-white mb-4" />, title: "Safe Handling", desc: "Your packages are treated with care. We ensure proper handling of all items, from documents to food."},
              {icon: <FaUserFriends className="text-4xl text-white mb-4" />, title: "Professional Riders", desc: "Our riders are vetted, trained professionals who represent our commitment to quality service."},
              {icon: <FaMoneyBillWave className="text-4xl text-white mb-4" />, title: "Transparent Pricing", desc: "No hidden fees. We offer clear pricing based on distance and package type."},
              {icon: <FaCheckCircle className="text-4xl text-white mb-4" />, title: "Delivery Confirmation", desc: "Get real-time updates and confirmation when your delivery is complete."},
              {icon: <FaEnvelope className="text-4xl text-white mb-4" />, title: "Customer Support", desc: "Our dedicated support team is ready to assist you with any questions or concerns."}
            ].map((feature, idx) => (
              <div key={idx} className="bg-blue-700 bg-opacity-50 p-6 rounded-lg text-center hover:bg-opacity-70 transition">
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="opacity-90">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl mx-auto">Find answers to common questions about our services.</p>
          <div className="mt-10 max-w-3xl mx-auto space-y-4">
            {[
              {q: "How quickly can you deliver my package?", a: "We offer standard delivery (1-2 hours) and express delivery (30-45 minutes) depending on your location and needs."},
              {q: "What types of payment do you accept?", a: "We accept cash on delivery, bank transfers, and mobile payments through various platforms."},
              {q: "Do you deliver on weekends and holidays?", a: "Yes, we operate 7 days a week, including holidays, to ensure you get your deliveries when you need them."},
              {q: "What's the maximum package size you can deliver?", a: "Our standard service handles packages up to 5kg. For larger items, please contact us for specialized delivery options."},
              {q: "How do I track my delivery?", a: "Once your booking is confirmed, you'll receive a tracking link via SMS or WhatsApp to monitor your delivery in real-time."}
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600">Have more questions? We're happy to help!</p>
            <div className="mt-4 flex justify-center gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700"><FaPhone className="mr-2" /> Call Us</Button>
              <Button className="bg-green-600 hover:bg-green-700"><FaWhatsapp className="mr-2" /> WhatsApp</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Book a Rider</h2>
          <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl mx-auto">Fill out the form below to schedule your delivery or get a price estimate.</p>
          {showBookingConfirmation ? (
            <div className="mt-8 max-w-md mx-auto bg-white p-8 shadow-lg rounded-lg text-center">
              <div className="text-green-500 text-5xl mb-4 flex justify-center"><FaCheckCircle /></div>
              <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600 mb-6">Thank you for choosing our service. A rider will be assigned shortly.</p>
              <p className="font-medium">Your booking reference: <span className="text-blue-600 font-bold">DR{Math.floor(Math.random() * 10000)}</span></p>
              <Button className="mt-6 bg-blue-600 hover:bg-blue-700 w-full" onClick={() => setShowBookingConfirmation(false)}>Make Another Booking</Button>
            </div>
          ) : (
            <div className="mt-8 max-w-lg mx-auto bg-white p-6 shadow-md rounded-lg">
              <form onSubmit={handleBookingSubmit}>
                {formStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2 mb-4">Delivery Details</h3>
                    <div>
                      <label className="block text-sm font-medium mb-1">Delivery Type</label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Select service type" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="food">Food Delivery</SelectItem>
                          <SelectItem value="document">Document Delivery</SelectItem>
                          <SelectItem value="parcel">Parcel Delivery</SelectItem>
                          <SelectItem value="grocery">Grocery Delivery</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div><label className="block text-sm font-medium mb-1">Pickup Location</label><Input placeholder="Enter pickup address" /></div>
                    <div><label className="block text-sm font-medium mb-1">Delivery Location</label><Input placeholder="Enter delivery address" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium mb-1">Date</label><Input type="date" /></div>
                      <div><label className="block text-sm font-medium mb-1">Time</label><Input type="time" /></div>
                    </div>
                    <div><label className="block text-sm font-medium mb-1">Package Description</label><Textarea placeholder="Briefly describe what you're sending" className="resize-none" /></div>
                    <div className="flex gap-4">
                      <Button type="button" className="flex-1 bg-gray-200 text-gray-800 hover:bg-gray-300" onClick={calculateEstimate}>Get Price Estimate</Button>
                      <Button type="button" className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={() => setFormStep(2)}>Next</Button>
                    </div>
                    {showPriceEstimate && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-md border border-blue-200">
                        <h4 className="font-semibold text-blue-800">Price Estimate</h4>
                        <p className="mt-1">Standard Delivery: <span className="font-bold">₦1,800</span></p>
                        <p className="mt-1">Express Delivery: <span className="font-bold">₦2,800</span></p>
                        <p className="text-xs text-gray-600 mt-2">*Final price may vary based on actual distance and package details</p>
                      </div>
                    )}
                  </div>
                )}
                {formStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2 mb-4">Contact Information</h3>
                    <div><label className="block text-sm font-medium mb-1">Your Name</label><Input placeholder="Enter your full name" /></div>
                    <div><label className="block text-sm font-medium mb-1">Phone Number</label><Input placeholder="Enter your phone number" /></div>
                    <div><label className="block text-sm font-medium mb-1">Email (Optional)</label><Input placeholder="Enter your email address" type="email" /></div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Preferred Contact Method</label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Select contact method" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="phone">Phone Call</SelectItem>
                          <SelectItem value="whatsapp">WhatsApp</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                          <SelectItem value="email">Email</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div><label className="block text-sm font-medium mb-1">Special Instructions (Optional)</label><Textarea placeholder="Any additional information for the rider" className="resize-none" /></div>
                    <div className="flex gap-4">
                      <Button type="button" className="flex-1 bg-gray-200 text-gray-800 hover:bg-gray-300" onClick={() => setFormStep(1)}>Back</Button>
                      <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">Book Now</Button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
          <div className="mt-8 text-center">
            <p className="text-gray-600">Need assistance with your booking?</p>
            <div className="mt-2 flex justify-center gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700"><FaPhone className="mr-2" /> Call Support</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Clients/Partners */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Trusted By</h2>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-70">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 font-semibold">Partner {num}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center max-w-4xl mx-auto">
            <div className="w-full md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">Download Our Mobile App</h2>
              <p className="text-gray-600 mb-6">Get even faster service with our mobile app. Track your deliveries in real-time, save your favorite routes, and get exclusive discounts.</p>
              <div className="flex gap-4">
                <Button className="bg-black hover:bg-gray-800 text-white px-8">App Store</Button>
                <Button className="bg-black hover:bg-gray-800 text-white px-8">Google Play</Button>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="w-64 h-96 bg-gray-200 rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-500">App Screenshot</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-2xl font-bold text-center mb-4">Stay Updated</h2>
          <p className="text-center text-gray-600 mb-6">Subscribe to our newsletter for exclusive offers and updates.</p>
          <div className="flex">
            <Input placeholder="Enter your email" className="rounded-r-none" />
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-l-none">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">About Us</h3>
              <p className="mb-4 text-blue-100">We're a reliable dispatch service dedicated to providing fast and efficient deliveries across the city.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-blue-200 hover:text-white"><FaFacebook size={24} /></a>
                <a href="#" className="text-blue-200 hover:text-white"><FaTwitter size={24} /></a>
                <a href="#" className="text-blue-200 hover:text-white"><FaInstagram size={24} /></a>
                <a href="#" className="text-blue-200 hover:text-white"><FaWhatsapp size={24} /></a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#services" className="text-blue-200 hover:text-white">Services</a></li>
                <li><a href="#pricing" className="text-blue-200 hover:text-white">Pricing</a></li>
                <li><a href="#testimonials" className="text-blue-200 hover:text-white">Testimonials</a></li>
                <li><a href="#booking" className="text-blue-200 hover:text-white">Book Now</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Service Areas</h3>
              <ul className="space-y-2">
                <li><span className="text-blue-200">Lagos Mainland</span></li>
                <li><span className="text-blue-200">Victoria Island</span></li>
                <li><span className="text-blue-200">Ikeja</span></li>
                <li><span className="text-blue-200">Lekki</span></li>
                <li><span className="text-blue-200">Ajah</span></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-blue-300" /><span className="text-blue-200">123 Delivery Road, Lagos</span></li>
                <li className="flex items-center gap-2"><FaPhone className="text-blue-300" /><span className="text-blue-200">+234 901 234 5678</span></li>
                <li className="flex items-center gap-2"><FaWhatsapp className="text-blue-300" /><span className="text-blue-200">+234 901 234 5678</span></li>
                <li className="flex items-center gap-2"><FaEnvelope className="text-blue-300" /><span className="text-blue-200">info@swiftrider.com</span></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-blue-700 text-center">
            <p className="text-blue-200">© {new Date().getFullYear()} SwiftRider. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Fixed Contact Button */}
      <div className="fixed bottom-8 right-8 z-20">
        <Button className="w-16 h-16 rounded-full bg-green-600 hover:bg-green-700 shadow-lg flex items-center justify-center">
          <FaWhatsapp size={32} />
        </Button>
      </div>
    </div>
  );
};

export default DispatchLandingPage;