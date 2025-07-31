import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Users, Mail, Phone, Calendar, MessageCircle, ArrowLeft, Gift, Plus, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import type { Rsvp, GiftItem, InsertGiftItem } from "@shared/schema";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("rsvps");
  const [showAddGift, setShowAddGift] = useState(false);
  const [newGift, setNewGift] = useState<Partial<InsertGiftItem>>({
    name: "",
    description: "",
    category: "",
    price: "",
    priority: 1
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: rsvps, isLoading: rsvpsLoading, error: rsvpsError } = useQuery<Rsvp[]>({
    queryKey: ['/api/rsvps'],
    queryFn: async () => {
      const response = await fetch('/api/rsvps');
      if (!response.ok) {
        throw new Error('Failed to fetch RSVPs');
      }
      return response.json();
    }
  });

  const { data: gifts, isLoading: giftsLoading, error: giftsError } = useQuery<GiftItem[]>({
    queryKey: ['/api/gifts'],
    queryFn: async () => {
      const response = await fetch('/api/gifts');
      if (!response.ok) {
        throw new Error('Failed to fetch gifts');
      }
      return response.json();
    }
  });

  const totalGuests = rsvps?.reduce((sum, rsvp) => sum + rsvp.guests, 0) || 0;
  const totalRsvps = rsvps?.length || 0;
  const totalGifts = gifts?.length || 0;
  const purchasedGifts = gifts?.filter(gift => gift.isPurchased).length || 0;

  const addGiftMutation = useMutation({
    mutationFn: async (giftData: InsertGiftItem) => {
      const response = await apiRequest('POST', '/api/gifts', giftData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Gift Added",
        description: "New gift item has been added to the registry.",
      });
      setNewGift({ name: "", description: "", category: "", price: "", priority: 1 });
      setShowAddGift(false);
      queryClient.invalidateQueries({ queryKey: ['/api/gifts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add gift item.",
        variant: "destructive",
      });
    }
  });

  const deleteGiftMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest('DELETE', `/api/gifts/${id}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Gift Deleted",
        description: "Gift item has been removed from the registry.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/gifts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete gift item.",
        variant: "destructive",
      });
    }
  });

  const handleAddGift = () => {
    if (!newGift.name || !newGift.category) {
      toast({
        title: "Missing Information",
        description: "Please provide at least a name and category.",
        variant: "destructive",
      });
      return;
    }
    addGiftMutation.mutate(newGift as InsertGiftItem);
  };

  if (rsvpsLoading || giftsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy mx-auto mb-4"></div>
          <p className="text-charcoal">Loading admin data...</p>
        </div>
      </div>
    );
  }

  if (rsvpsError || giftsError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading data</p>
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
                Admin Dashboard
              </h1>
              <p className="text-cream/80 text-sm sm:text-base">
                Alhaja Afolabi Sidikat Aduke's 70th Birthday Celebration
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
        <div className="grid md:grid-cols-4 gap-6 mb-8">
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
                <Gift className="w-5 h-5 mr-2" />
                Gift Registry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-charcoal">{totalGifts}</p>
              <p className="text-sm text-charcoal/70">{purchasedGifts} purchased</p>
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

        {/* Tabbed Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white shadow-lg">
            <TabsTrigger value="rsvps" className="data-[state=active]:bg-burgundy data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              RSVPs ({totalRsvps})
            </TabsTrigger>
            <TabsTrigger value="gifts" className="data-[state=active]:bg-burgundy data-[state=active]:text-white">
              <Gift className="w-4 h-4 mr-2" />
              Gift Registry ({totalGifts})
            </TabsTrigger>
          </TabsList>

          {/* RSVP Tab */}
          <TabsContent value="rsvps" className="space-y-4 mt-6">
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
          </TabsContent>

          {/* Gift Registry Tab */}
          <TabsContent value="gifts" className="space-y-4 mt-6">
            <div className="flex justify-between items-center">
              <h3 className="font-playfair text-xl font-bold text-charcoal">Gift Items</h3>
              <Button 
                onClick={() => setShowAddGift(!showAddGift)}
                className="bg-burgundy hover:bg-burgundy/90 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Gift Item
              </Button>
            </div>

            {/* Add Gift Form */}
            {showAddGift && (
              <Card className="bg-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-burgundy">Add New Gift Item</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-charcoal block mb-2">Name *</label>
                      <Input
                        value={newGift.name || ""}
                        onChange={(e) => setNewGift({ ...newGift, name: e.target.value })}
                        placeholder="Gift item name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-charcoal block mb-2">Category *</label>
                      <Select value={newGift.category || ""} onValueChange={(value) => setNewGift({ ...newGift, category: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Books & Literature">Books & Literature</SelectItem>
                          <SelectItem value="Home & Garden">Home & Garden</SelectItem>
                          <SelectItem value="Fashion & Accessories">Fashion & Accessories</SelectItem>
                          <SelectItem value="Health & Wellness">Health & Wellness</SelectItem>
                          <SelectItem value="Kitchen & Dining">Kitchen & Dining</SelectItem>
                          <SelectItem value="Personal Care">Personal Care</SelectItem>
                          <SelectItem value="Charitable Donations">Charitable Donations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-charcoal block mb-2">Description</label>
                    <Textarea
                      value={newGift.description || ""}
                      onChange={(e) => setNewGift({ ...newGift, description: e.target.value })}
                      placeholder="Brief description of the gift item"
                      rows={3}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-charcoal block mb-2">Price Range</label>
                      <Input
                        value={newGift.price || ""}
                        onChange={(e) => setNewGift({ ...newGift, price: e.target.value })}
                        placeholder="e.g., ₦10,000 - ₦15,000"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-charcoal block mb-2">Priority</label>
                      <Select value={newGift.priority?.toString() || "1"} onValueChange={(value) => setNewGift({ ...newGift, priority: parseInt(value) })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Low Priority</SelectItem>
                          <SelectItem value="2">Medium Priority</SelectItem>
                          <SelectItem value="3">High Priority</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button 
                      onClick={handleAddGift}
                      disabled={addGiftMutation.isPending}
                      className="bg-burgundy hover:bg-burgundy/90 text-white"
                    >
                      {addGiftMutation.isPending ? "Adding..." : "Add Gift"}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowAddGift(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Gift Items List */}
            {gifts && gifts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gifts.map((gift) => (
                  <Card key={gift.id} className="bg-white shadow-lg">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start gap-2">
                        <CardTitle className="font-playfair text-lg text-charcoal leading-tight">
                          {gift.name}
                        </CardTitle>
                        <Badge className={`
                          ${gift.priority === 3 ? 'bg-red-100 text-red-800 border-red-200' : 
                            gift.priority === 2 ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 
                            'bg-blue-100 text-blue-800 border-blue-200'}
                        `} variant="outline">
                          {gift.priority === 3 ? 'High' : gift.priority === 2 ? 'Medium' : 'Low'}
                        </Badge>
                      </div>
                      <p className="text-sm text-charcoal/70">{gift.category}</p>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      {gift.description && (
                        <p className="text-charcoal/80 text-sm mb-3 leading-relaxed">
                          {gift.description}
                        </p>
                      )}
                      
                      {gift.price && (
                        <p className="font-semibold text-burgundy mb-3">
                          {gift.price}
                        </p>
                      )}
                      
                      {gift.isPurchased ? (
                        <div className="flex items-center justify-center p-3 bg-green-50 rounded-lg border border-green-200 mb-3">
                          <Check className="w-4 h-4 text-green-600 mr-2" />
                          <span className="text-green-700 font-medium text-sm">
                            Purchased by {gift.purchasedBy}
                          </span>
                        </div>
                      ) : (
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-3">
                          <span className="text-blue-700 font-medium text-sm">
                            Available for purchase
                          </span>
                        </div>
                      )}
                      
                      <Button
                        onClick={() => deleteGiftMutation.mutate(gift.id)}
                        disabled={deleteGiftMutation.isPending}
                        variant="outline"
                        size="sm"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-white shadow-lg">
                <CardContent className="p-8 text-center">
                  <Gift className="w-12 h-12 text-burgundy/30 mx-auto mb-4" />
                  <h3 className="font-playfair text-xl text-charcoal mb-2">No Gift Items</h3>
                  <p className="text-charcoal/70">
                    Add gift items to the registry using the button above.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}