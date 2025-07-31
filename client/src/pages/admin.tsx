import { useQuery } from "@tanstack/react-query";
import { Users, Mail, Phone, Calendar, MessageCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Rsvp } from "@shared/schema";

export default function Admin() {
  const { data: rsvps, isLoading, error } = useQuery<Rsvp[]>({
    queryKey: ['/api/rsvps'],
    queryFn: async () => {
      const response = await fetch('/api/rsvps');
      if (!response.ok) {
        throw new Error('Failed to fetch RSVPs');
      }
      return response.json();
    }
  });

  const totalGuests = rsvps?.reduce((sum, rsvp) => sum + rsvp.guests, 0) || 0;
  const totalRsvps = rsvps?.length || 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy mx-auto mb-4"></div>
          <p className="text-charcoal">Loading RSVPs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading RSVPs</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold">
      {/* Header */}
      <header className="bg-charcoal text-cream shadow-lg">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-playfair text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">
                RSVP Management
              </h1>
              <p className="text-cream/80 text-sm sm:text-base">
                AFOLABI SIDIKAT ADUKE's 70th Birthday Celebration
              </p>
            </div>
            <Link href="/">
              <Button variant="outline" className="border-cream text-cream hover:bg-cream hover:text-charcoal text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Back to Invitation</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-burgundy flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Total RSVPs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-charcoal">{totalRsvps}</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-burgundy flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Total Guests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-charcoal">{totalGuests}</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-burgundy flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Event Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-charcoal">Oct 11, 2025</p>
              <p className="text-sm text-charcoal/70">6:00 PM - 10:00 PM</p>
            </CardContent>
          </Card>
        </div>

        {/* RSVPs List */}
        <div className="space-y-4">
          <h2 className="font-playfair text-2xl font-bold text-charcoal mb-4">
            Guest Responses
          </h2>
          
          {rsvps && rsvps.length > 0 ? (
            rsvps.map((rsvp) => (
              <Card key={rsvp.id} className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                        <h3 className="font-playfair text-lg sm:text-xl font-bold text-charcoal">
                          {rsvp.name}
                        </h3>
                        <Badge variant="secondary" className="bg-burgundy text-white self-start sm:self-auto">
                          {rsvp.guests} {rsvp.guests === 1 ? 'Guest' : 'Guests'}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center text-charcoal">
                          <Mail className="w-4 h-4 mr-3 text-burgundy" />
                          <span className="break-all">{rsvp.email}</span>
                        </div>
                        
                        {rsvp.phone && (
                          <div className="flex items-center text-charcoal">
                            <Phone className="w-4 h-4 mr-3 text-burgundy" />
                            <span>{rsvp.phone}</span>
                          </div>
                        )}
                        
                        <div className="flex items-center text-charcoal">
                          <Calendar className="w-4 h-4 mr-3 text-burgundy" />
                          <span>
                            {new Date(rsvp.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {rsvp.message && (
                      <div>
                        <div className="flex items-start mb-2">
                          <MessageCircle className="w-4 h-4 mr-2 text-burgundy mt-1" />
                          <h4 className="font-medium text-charcoal">Message</h4>
                        </div>
                        <div className="bg-blush rounded-lg p-4">
                          <p className="text-charcoal italic">"{rsvp.message}"</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 text-burgundy/30 mx-auto mb-4" />
                <h3 className="font-playfair text-xl text-charcoal mb-2">No RSVPs Yet</h3>
                <p className="text-charcoal/70">
                  Guest responses will appear here once people start RSVPing.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}