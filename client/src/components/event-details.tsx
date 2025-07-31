import { Calendar, Clock, MapPin } from "lucide-react";

export default function EventDetails() {
  return (
    <div className="bg-white/50 rounded-2xl p-6 md:p-8 mb-8 backdrop-blur-sm">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-3">
            <Calendar className="text-burgundy text-xl mr-3 w-5 h-5" />
            <h4 className="font-playfair text-charcoal text-lg font-semibold">Date</h4>
          </div>
          <p className="text-charcoal font-medium">
            Saturday, October 11th, 2025
          </p>
        </div>
        
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-3">
            <Clock className="text-burgundy text-xl mr-3 w-5 h-5" />
            <h4 className="font-playfair text-charcoal text-lg font-semibold">Time</h4>
          </div>
          <p className="text-charcoal font-medium">
            6:00 PM - 10:00 PM
          </p>
        </div>
        
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-3">
            <MapPin className="text-burgundy text-xl mr-3 w-5 h-5" />
            <h4 className="font-playfair text-charcoal text-lg font-semibold">Venue</h4>
          </div>
          <p className="text-charcoal font-medium">
            17, Church Street, Ofada Town<br/>
            Mowe, Ogun State, Nigeria
          </p>
        </div>
        
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-3">
            <span className="text-burgundy text-xl mr-3">🧭</span>
            <h4 className="font-playfair text-charcoal text-lg font-semibold">Directions</h4>
          </div>
          <p className="text-charcoal font-medium text-sm leading-relaxed">
            Take a bus from Berger, alight at Mowe B/S. Cross to the other side and take napep going to Ofada roundabout. Take bike from there to Rod Hotel - the venue is beside Rod Hotel.
          </p>
        </div>
      </div>
    </div>
  );
}
