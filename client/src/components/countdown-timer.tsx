import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    // Birthday date: October 11th, 2025 at 6:00 PM
    const birthdayDate = new Date('2025-10-11T18:00:00').getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = birthdayDate - now;
      
      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        setTimeLeft({ days, hours, minutes, seconds });
        setIsExpired(false);
      } else {
        setIsExpired(true);
      }
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (isExpired) {
    return (
      <div className="text-center mb-8">
        <h4 className="font-playfair text-burgundy text-xl font-semibold mb-4">
          🎉 It's Celebration Time! 🎉
        </h4>
      </div>
    );
  }

  return (
    <div className="text-center mb-8">
      <h4 className="font-playfair text-burgundy text-xl font-semibold mb-4">
        Celebration Countdown
      </h4>
      <div className="flex justify-center space-x-2 sm:space-x-4">
        <div className="text-center">
          <div className="font-playfair text-2xl sm:text-3xl font-bold text-burgundy">
            {timeLeft.days.toString().padStart(2, '0')}
          </div>
          <div className="text-charcoal text-xs sm:text-sm">Days</div>
        </div>
        <div className="text-center">
          <div className="font-playfair text-2xl sm:text-3xl font-bold text-burgundy">
            {timeLeft.hours.toString().padStart(2, '0')}
          </div>
          <div className="text-charcoal text-xs sm:text-sm">Hours</div>
        </div>
        <div className="text-center">
          <div className="font-playfair text-2xl sm:text-3xl font-bold text-burgundy">
            {timeLeft.minutes.toString().padStart(2, '0')}
          </div>
          <div className="text-charcoal text-xs sm:text-sm">Minutes</div>
        </div>
        <div className="text-center">
          <div className="font-playfair text-2xl sm:text-3xl font-bold text-burgundy">
            {timeLeft.seconds.toString().padStart(2, '0')}
          </div>
          <div className="text-charcoal text-xs sm:text-sm">Seconds</div>
        </div>
      </div>
    </div>
  );
}
