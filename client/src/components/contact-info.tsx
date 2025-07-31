import { Users, Phone, Mail } from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
      <h3 className="font-playfair text-burgundy text-2xl font-bold mb-6 text-center">
        Contact Information
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center">
          <Users className="text-burgundy text-lg mr-4 w-6 h-6" />
          <div>
            <p className="font-medium text-charcoal">Event Organizer</p>
            <p className="text-charcoal">[Organizer Name]</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <Phone className="text-burgundy text-lg mr-4 w-6 h-6" />
          <div>
            <p className="font-medium text-charcoal">Phone</p>
            <p className="text-charcoal">[Phone Number]</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <Mail className="text-burgundy text-lg mr-4 w-6 h-6" />
          <div>
            <p className="font-medium text-charcoal">Email</p>
            <p className="text-charcoal">[Email Address]</p>
          </div>
        </div>
      </div>
    </div>
  );
}
