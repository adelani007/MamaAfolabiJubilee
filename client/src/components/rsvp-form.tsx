import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertRsvpSchema, type InsertRsvp } from "@shared/schema";

export default function RsvpForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<InsertRsvp>({
    resolver: zodResolver(insertRsvpSchema),
    defaultValues: {
      guests: 1
    }
  });

  const rsvpMutation = useMutation({
    mutationFn: async (data: InsertRsvp) => {
      const response = await apiRequest('POST', '/api/rsvps', data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "RSVP Submitted Successfully! 🎉",
        description: "Thank you for confirming your attendance. We look forward to celebrating with you!",
      });
      reset();
      queryClient.invalidateQueries({ queryKey: ['/api/rsvps'] });
    },
    onError: (error: any) => {
      toast({
        title: "RSVP Submission Failed",
        description: error.message || "There was an error submitting your RSVP. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertRsvp) => {
    rsvpMutation.mutate(data);
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
      <h3 className="font-playfair text-burgundy text-2xl font-bold mb-6 text-center">
        Please RSVP
      </h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-charcoal font-medium">
            Full Name *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-rosegold rounded-lg focus:outline-none focus:border-burgundy transition-colors"
            {...register('name')}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email" className="text-charcoal font-medium">
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-rosegold rounded-lg focus:outline-none focus:border-burgundy transition-colors"
            {...register('email')}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="phone" className="text-charcoal font-medium">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            className="w-full px-4 py-3 border border-rosegold rounded-lg focus:outline-none focus:border-burgundy transition-colors"
            {...register('phone')}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="guests" className="text-charcoal font-medium">
            Number of Guests
          </Label>
          <Select onValueChange={(value) => setValue('guests', parseInt(value))}>
            <SelectTrigger className="w-full px-4 py-3 border border-rosegold rounded-lg focus:outline-none focus:border-burgundy transition-colors">
              <SelectValue placeholder="Select number of guests" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Person</SelectItem>
              <SelectItem value="2">2 People</SelectItem>
              <SelectItem value="3">3 People</SelectItem>
              <SelectItem value="4">4 People</SelectItem>
              <SelectItem value="5">5+ People</SelectItem>
            </SelectContent>
          </Select>
          {errors.guests && (
            <p className="text-red-500 text-sm mt-1">{errors.guests.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="message" className="text-charcoal font-medium">
            Special Message (Optional)
          </Label>
          <Textarea
            id="message"
            rows={3}
            placeholder="Share a birthday wish or special message"
            className="w-full px-4 py-3 border border-rosegold rounded-lg focus:outline-none focus:border-burgundy transition-colors resize-none"
            {...register('message')}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>
        
        <Button
          type="submit"
          disabled={rsvpMutation.isPending}
          className="w-full gradient-burgundy-gold text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          {rsvpMutation.isPending ? (
            <>
              <span className="animate-spin mr-2">⏳</span>
              Submitting RSVP...
            </>
          ) : (
            <>
              ✈️ Send RSVP
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
