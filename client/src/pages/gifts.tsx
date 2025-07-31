import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Gift, ShoppingCart, Check, Star, ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import type { GiftItem } from "@shared/schema";

export default function Gifts() {
  const [buyerName, setBuyerName] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: gifts, isLoading, error } = useQuery<GiftItem[]>({
    queryKey: ['/api/gifts'],
    queryFn: async () => {
      const response = await fetch('/api/gifts');
      if (!response.ok) {
        throw new Error('Failed to fetch gifts');
      }
      return response.json();
    }
  });

  const purchaseGiftMutation = useMutation({
    mutationFn: async ({ id, purchasedBy }: { id: string, purchasedBy: string }) => {
      const response = await apiRequest('PATCH', `/api/gifts/${id}`, {
        isPurchased: 1,
        purchasedBy
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Thank you! 🎁",
        description: "Gift marked as purchased. Your thoughtfulness is appreciated!",
      });
      setBuyerName("");
      queryClient.invalidateQueries({ queryKey: ['/api/gifts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "There was an error marking the gift as purchased.",
        variant: "destructive",
      });
    }
  });

  const handlePurchase = (giftId: string) => {
    if (!buyerName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter your name to mark this gift as purchased.",
        variant: "destructive",
      });
      return;
    }
    
    purchaseGiftMutation.mutate({ id: giftId, purchasedBy: buyerName.trim() });
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 3: return "bg-red-100 text-red-800 border-red-200";
      case 2: return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 3: return "High Priority";
      case 2: return "Medium Priority";
      default: return "Low Priority";
    }
  };

  const groupedGifts = gifts?.reduce((acc, gift) => {
    if (!acc[gift.category]) {
      acc[gift.category] = [];
    }
    acc[gift.category].push(gift);
    return acc;
  }, {} as Record<string, GiftItem[]>) || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy mx-auto mb-4"></div>
          <p className="text-charcoal">Loading gift registry...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blush via-cream to-rosegold flex items-center justify-center">
        <div className="text-center">
          <Gift className="w-12 h-12 text-burgundy/50 mx-auto mb-4" />
          <p className="text-charcoal mb-4">Unable to load gift registry</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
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
                Gift Registry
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

      {/* Gift Registry Content */}
      <section className="container mx-auto px-4 py-8">
        
        {/* Introduction */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
            <Gift className="w-12 h-12 text-burgundy mx-auto mb-4" />
            <h2 className="font-playfair text-2xl text-burgundy font-bold mb-3">
              Thoughtful Gift Ideas
            </h2>
            <p className="text-charcoal leading-relaxed mb-4">
              Your presence is the greatest gift, but if you'd like to honor Alhaja Afolabi Sidikat Aduke 
              with something special, here are some thoughtful suggestions. Please mark items as 
              purchased to help coordinate gifts.
            </p>
            
            {/* Buyer Name Input */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
              <Input
                type="text"
                placeholder="Enter your name"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                className="max-w-xs"
              />
              <p className="text-sm text-charcoal/70">
                (Required to mark gifts as purchased)
              </p>
            </div>
          </div>
        </div>

        {/* Gift Categories */}
        {Object.keys(groupedGifts).length === 0 ? (
          <div className="text-center">
            <Card className="bg-white shadow-lg max-w-md mx-auto">
              <CardContent className="p-8">
                <Gift className="w-12 h-12 text-burgundy/30 mx-auto mb-4" />
                <h3 className="font-playfair text-xl text-charcoal mb-2">Gift Registry Coming Soon</h3>
                <p className="text-charcoal/70">
                  The gift registry is being prepared. Please check back soon!
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedGifts).map(([category, categoryGifts]) => (
              <div key={category}>
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-4 flex items-center">
                  <span className="text-burgundy mr-2">{getCategoryIcon(category)}</span>
                  {category}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryGifts.map((gift) => (
                    <Card key={gift.id} className={`bg-white shadow-lg transition-all duration-300 ${gift.isPurchased ? 'opacity-75' : 'hover:shadow-xl'}`}>
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start gap-2">
                          <CardTitle className="font-playfair text-lg text-charcoal leading-tight">
                            {gift.name}
                          </CardTitle>
                          <Badge className={getPriorityColor(gift.priority)} variant="outline">
                            {getPriorityText(gift.priority)}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        {gift.description && (
                          <p className="text-charcoal/80 text-sm mb-3 leading-relaxed">
                            {gift.description}
                          </p>
                        )}
                        
                        {gift.price && (
                          <p className="font-semibold text-burgundy mb-4">
                            {gift.price}
                          </p>
                        )}
                        
                        {gift.isPurchased ? (
                          <div className="flex items-center justify-center p-3 bg-green-50 rounded-lg border border-green-200">
                            <Check className="w-5 h-5 text-green-600 mr-2" />
                            <span className="text-green-700 font-medium">
                              Purchased by {gift.purchasedBy}
                            </span>
                          </div>
                        ) : (
                          <Button
                            onClick={() => handlePurchase(gift.id)}
                            disabled={purchaseGiftMutation.isPending || !buyerName.trim()}
                            className="w-full bg-burgundy hover:bg-burgundy/90 text-white"
                          >
                            {purchaseGiftMutation.isPending ? (
                              <>
                                <span className="animate-spin mr-2">⏳</span>
                                Marking as Purchased...
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                Mark as Purchased
                              </>
                            )}
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const iconMap: Record<string, string> = {
    "Books & Literature": "📚",
    "Home & Garden": "🏡",
    "Fashion & Accessories": "👗",
    "Health & Wellness": "🌿",
    "Hobbies & Crafts": "🎨",
    "Technology": "💻",
    "Kitchen & Dining": "🍽️",
    "Personal Care": "💄",
    "Experiences": "🎭",
    "Charitable Donations": "❤️"
  };
  
  return iconMap[category] || "🎁";
}