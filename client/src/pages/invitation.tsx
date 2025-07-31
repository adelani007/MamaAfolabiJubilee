import { Gift, Calendar, Clock, MapPin, Heart, Cake } from "lucide-react";
import CountdownTimer from "@/components/countdown-timer";
import RsvpForm from "@/components/rsvp-form";
import EventDetails from "@/components/event-details";
import ContactInfo from "@/components/contact-info";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import mumPhoto from "@assets/mum_1753971415993.jpg";

export default function Invitation() {
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = "You're invited to Alhaja Afolabi Sidikat Aduke's 70th Birthday Celebration!";
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(text + '\n\n' + url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url).then(() => {
          alert('Invitation link copied to clipboard!');
        }).catch(() => {
          alert('Unable to copy link. Please copy the URL manually.');
        });
        break;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-celebration-gradient relative overflow-hidden">
      {/* Enhanced floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Animated birthday decorations */}
        <div className="animate-float absolute top-10 left-10 text-6xl opacity-20" style={{color: 'hsl(48, 74%, 52%)', animationDelay: '0s'}}>
          <Cake />
        </div>
        <div className="animate-float absolute top-20 right-16 text-5xl opacity-25" style={{color: 'hsl(328, 85%, 70%)', animationDelay: '2s'}}>
          <Gift />
        </div>
        <div className="animate-float absolute bottom-20 left-20 text-4xl opacity-20" style={{color: 'hsl(343, 75%, 32%)', animationDelay: '4s'}}>
          <Heart />
        </div>
        <div className="animate-float absolute top-40 left-1/3 text-3xl opacity-15" style={{color: 'hsl(262, 52%, 88%)', animationDelay: '1s'}}>
          🎈
        </div>
        <div className="animate-float absolute bottom-40 right-1/4 text-4xl opacity-20" style={{color: 'hsl(152, 68%, 85%)', animationDelay: '3s'}}>
          🎉
        </div>
        <div className="animate-float absolute top-1/2 right-10 text-3xl opacity-15" style={{color: 'hsl(32, 94%, 68%)', animationDelay: '5s'}}>
          ✨
        </div>
        <div className="animate-float absolute bottom-10 left-1/2 text-4xl opacity-20" style={{color: 'hsl(16, 82%, 65%)', animationDelay: '6s'}}>
          🌟
        </div>
        <div className="animate-float absolute top-1/3 left-16 text-3xl opacity-15" style={{color: 'hsl(25, 85%, 75%)', animationDelay: '7s'}}>
          🎊
        </div>
      </div>
      
      {/* Subtle pattern overlay */}
      <div className="fixed inset-0 bg-party-pattern opacity-30 z-0"></div>

      {/* Header */}
      <header className="relative py-4 md:py-6 px-4 text-center z-10">
        <div className="animate-fade-in">
          <h1 className="font-dancing text-burgundy text-3xl sm:text-4xl md:text-6xl font-bold mb-2">
            You're Invited
          </h1>
          <div className="w-16 md:w-24 h-1 decorative-border mx-auto rounded-full"></div>
        </div>
      </header>

      {/* Main Invitation Card */}
      <main className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <div className="invitation-card rounded-3xl p-8 md:p-12 mb-12 animate-slide-up">
          
          {/* Photo Section */}
          <div className="text-center mb-8">
            <div className="inline-block photo-frame rounded-full p-2 mb-6">
              <img 
                src={mumPhoto} 
                alt="Alhaja Afolabi Sidikat Aduke - 70th Birthday Celebrant" 
                className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover"
              />
            </div>
            
            <h2 className="font-playfair text-burgundy text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-tight">
              Alhaja Afolabi Sidikat Aduke
            </h2>
            <div className="w-24 sm:w-32 h-0.5 gradient-rosegold-warmgold mx-auto mb-4"></div>
          </div>

          {/* Birthday Announcement */}
          <div className="text-center mb-10">
            <h3 className="font-dancing text-burgundy text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
              70th Birthday
            </h3>
            <p className="font-playfair text-charcoal text-lg sm:text-xl md:text-2xl mb-6 leading-relaxed px-2">
              Join us as we celebrate seven decades of<br className="hidden sm:block"/>
              <span className="text-burgundy font-semibold">love, wisdom, and beautiful memories</span>
            </p>
            
            {/* Age Highlight */}
            <div className="inline-flex items-center gradient-burgundy-gold rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-6 mx-2">
              <span className="text-white font-playfair text-lg sm:text-xl md:text-2xl font-bold text-center">
                Celebrating 70 Years of Life
              </span>
            </div>
          </div>

          {/* Event Details */}
          <EventDetails />

          {/* Countdown Timer */}
          <CountdownTimer />

          {/* Special Message */}
          <div className="text-center gradient-burgundy-gold rounded-2xl p-4 sm:p-6 text-white mb-8 mx-2">
            <p className="font-playfair text-base sm:text-lg md:text-xl italic leading-relaxed">
              "Your presence is the greatest gift.<br className="hidden sm:block"/>
              Let's come together to honor a remarkable woman<br className="hidden sm:block"/>
              and celebrate the joy she brings to all our lives."
            </p>
          </div>
        </div>
      </main>

      {/* RSVP Section */}
      <section className="container mx-auto px-4 pb-12 max-w-4xl no-print relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* RSVP Form */}
          <RsvpForm />
          
          {/* Contact & Additional Info */}
          <div className="space-y-6">
            <ContactInfo />
            
            {/* Additional Information */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h3 className="font-playfair text-burgundy text-xl font-bold mb-4">
                Additional Information
              </h3>
              
              <div className="space-y-3 text-charcoal">
                <div className="flex items-start">
                  <div className="text-burgundy mr-3 mt-1">👔</div>
                  <div>
                    <span className="font-medium">Dress Code:</span>
                    <span> Semi-formal / Elegant Casual</span>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-burgundy mr-3 mt-1">🍽️</div>
                  <div>
                    <span className="font-medium">Refreshments:</span>
                    <span> Dinner and celebration cake will be served</span>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-burgundy mr-3 mt-1">🚗</div>
                  <div>
                    <span className="font-medium">Parking:</span>
                    <span> Free parking available on-site</span>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Gift className="text-burgundy mr-3 mt-1 w-4 h-4" />
                  <div>
                    <span className="font-medium">Gifts:</span>
                    <span> Your presence is the only present needed, but if you'd like to honor her with something special, </span>
                    <Link href="/gifts">
                      <span className="text-burgundy underline hover:text-burgundy/80 cursor-pointer font-medium">
                        view our gift registry
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Share Invitation */}
            <div className="gradient-burgundy-gold rounded-2xl p-6 text-white text-center">
              <h4 className="font-playfair text-xl font-bold mb-4">Share This Invitation</h4>
              <div className="flex justify-center space-x-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 text-white hover:text-white"
                  onClick={() => handleShare('facebook')}
                >
                  <span className="text-lg">📘</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 text-white hover:text-white"
                  onClick={() => handleShare('whatsapp')}
                >
                  <span className="text-lg">💬</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 text-white hover:text-white"
                  onClick={() => handleShare('email')}
                >
                  <span className="text-lg">✉️</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 text-white hover:text-white"
                  onClick={() => handleShare('copy')}
                >
                  <span className="text-lg">🔗</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-cream py-8 px-4 no-print relative z-10">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            <Button 
              onClick={handlePrint}
              className="bg-burgundy hover:bg-burgundy/90 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
            >
              🖨️ Print Invitation
            </Button>
            <Link href="/admin" className="w-full sm:w-auto">
              <Button 
                className="bg-charcoal hover:bg-charcoal/90 text-white px-6 py-3 rounded-lg w-full"
              >
                👥 View RSVPs
              </Button>
            </Link>
          </div>
          
          <div className="border-t border-cream/20 pt-6">
            <p className="text-cream/70 text-sm">
              Created with love for Alhaja Afolabi Sidikat Aduke's 70th Birthday Celebration
            </p>
            <p className="text-cream/50 text-xs mt-2">
              Please RSVP by October 5th, 2025
            </p>
            <p className="text-cream/40 text-xs mt-3">
              Designed by Alaafin (CEO ADUTECH EMPIRE)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
