import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Phone, Video, MapPin, Shield, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { useToast } from "@/hooks/use-toast";

const Booking = () => {
  const [selectedType, setSelectedType] = useState("");
  const [selectedCounselor, setSelectedCounselor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const sessionTypes = [
    {
      id: "individual",
      title: "Individual Counseling",
      description: "One-on-one session with a licensed counselor",
      icon: User,
      duration: "50 minutes",
      price: "Free for students"
    },
    {
      id: "group",
      title: "Group Therapy",
      description: "Small group session with peer support",
      icon: Calendar,
      duration: "90 minutes",
      price: "Free for students"
    },
    {
      id: "crisis",
      title: "Crisis Support",
      description: "Immediate support for urgent situations",
      icon: Phone,
      duration: "30 minutes",
      price: "Available 24/7"
    },
    {
      id: "online",
      title: "Online Session",
      description: "Video call with certified therapist",
      icon: Video,
      duration: "50 minutes",
      price: "Free for students"
    }
  ];

  const counselors = [
    {
      id: "dr-smith",
      name: "Dr. Sarah Smith",
      specialties: ["Anxiety", "Depression", "Stress Management"],
      languages: ["English", "Hindi"],
      rating: 4.9,
      experience: "8 years",
      availability: "Mon-Fri 9AM-5PM"
    },
    {
      id: "dr-kumar",
      name: "Dr. Raj Kumar",
      specialties: ["Academic Stress", "Social Anxiety", "Career Counseling"],
      languages: ["English", "Hindi", "Tamil"],
      rating: 4.8,
      experience: "12 years",
      availability: "Tue-Sat 10AM-6PM"
    },
    {
      id: "dr-williams",
      name: "Dr. Emily Williams",
      specialties: ["Trauma", "PTSD", "Relationship Issues"],
      languages: ["English", "Spanish"],
      rating: 4.9,
      experience: "10 years",
      availability: "Mon-Thu 8AM-4PM"
    }
  ];

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate booking process
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Booking Confirmed!",
        description: "You'll receive a confirmation email shortly with session details.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f0ead2]">
      <Header />

      <div className="pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <ScrollAnimationWrapper animation="fadeInUp">
            <div className="text-center mb-12">
              <h1 className="text-3xl text-[#7f5539] md:text-4xl lg:text-5xl font-bold mb-4 mt-7">
                Book Your{" "}
                <span className="text-healing-green">Counseling Session</span>
              </h1>
              <p className="text-lg text-[#0a0908] max-w-3xl mx-auto">
                Schedule a confidential appointment with our licensed mental
                health professionals. All sessions are free for students and
                completely private.
              </p>
            </div>
          </ScrollAnimationWrapper>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
            {/* Booking Form */}
            <div className="lg:col-span-2 ">
              <ScrollAnimationWrapper animation="slideInLeft">
                <Card className="shadow-calm bg-[#ffe747]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-healing-green " />
                      Secure Booking Form
                    </CardTitle>
                    <CardDescription className="text-[#000000] font-medium ">
                      Your information is encrypted and kept strictly
                      confidential
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Session Type Selection */}
                      <div>
                        <Label className="text-base font-medium mb-4 block text-[#000000]">
                          Select Session Type
                        </Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {sessionTypes.map((type) => (
                            <motion.div
                              key={type.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <Card
                                className={`cursor-pointer transition-all duration-300 ${
                                  selectedType === type.id
                                    ? "ring-2 ring-calm-blue bg-calm-blue/5"
                                    : "hover:shadow-gentle"
                                }`}
                                onClick={() => setSelectedType(type.id)}
                              >
                                <CardContent className="p-4 bg-[#c1d3fe] rounded-br-lg rounded-bl-lg rounded-tr-lg rounded-tl-lg border border-[#8b5e34]">
                                  <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-calm-blue/20 rounded-lg flex items-center justify-center">
                                      <type.icon className="w-5 h-5 text-[#00b4d8] " />
                                    </div>
                                    <div className="flex-1">
                                      <h3 className="font-medium mb-1 text-[#0a0908] ">
                                        {type.title}
                                      </h3>
                                      <p className="text-sm text-muted-foreground mb-2 text-[#edc4b3]">
                                        {type.description}
                                      </p>
                                      <div className="flex justify-between text-xs  ">
                                        <Badge
                                          variant="secondary"
                                          className="bg-[#48cae4] hover:bg-[#00b4d8] "
                                        >
                                          {type.duration}
                                        </Badge>
                                        <span className="text-[#02c39a] font-semibold">
                                          {type.price}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Counselor Selection */}
                      {selectedType && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                        >
                          <Label className="text-base font-medium mb-4 block  ">
                            Choose Your Counselor
                          </Label>
                          <div className="space-y-4 ">
                            {counselors.map((counselor) => (
                              <Card
                                key={counselor.id}
                                className={`cursor-pointer transition-all duration-300 ${
                                  selectedCounselor === counselor.id
                                    ? "ring-2 ring-healing-green bg-healing-green/5"
                                    : "hover:shadow-gentle"
                                }`}
                                onClick={() =>
                                  setSelectedCounselor(counselor.id)
                                }
                              >
                                <CardContent className="p-4 bg-[#ade8f4] rounded-br-lg rounded-bl-lg rounded-tr-lg rounded-tl-lg">
                                  <div className="flex items-start justify-between">
                                    <div>
                                      <h3 className="font-medium mb-2 text-[#000000]">
                                        {counselor.name}
                                      </h3>
                                      <div className="flex flex-wrap gap-2 mb-2">
                                        {counselor.specialties.map(
                                          (specialty) => (
                                            <Badge
                                              key={specialty}
                                              variant="outline"
                                              className="text-xs bg-[#cd9777] text-[#ede0d4] border-[#cd9777] "
                                            >
                                              {specialty}
                                            </Badge>
                                          )
                                        )}
                                      </div>
                                      <p className="text-sm text-[#0077b6]">
                                        Languages:{" "}
                                        {counselor.languages.join(", ")}
                                      </p>
                                      <p className="text-sm text-[#008000]">
                                        Available: {counselor.availability}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <div className="flex items-center gap-1 mb-1">
                                        <span className="text-sm font-medium">
                                          {counselor.rating}
                                        </span>
                                        <div className="text-yellow-500">★</div>
                                      </div>
                                      <p className="text-xs text-muted-foreground">
                                        {counselor.experience} exp.
                                      </p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* Date and Time Selection */}
                      {selectedCounselor && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="grid grid-cols-1 md:grid-cols-2 gap-4 "
                        >
                          <div>
                            <Label htmlFor="date">Preferred Date</Label>
                            <Input
                              id="date"
                              type="date"
                              value={selectedDate}
                              onChange={(e) => setSelectedDate(e.target.value)}
                              min={new Date().toISOString().split("T")[0]}
                              className="mt-1 bg-[#e6ccb2] border-[#e6b8a2] "
                            />
                          </div>

                          <div>
                            <Label>Preferred Time</Label>
                            <Select
                              value={selectedTime}
                              onValueChange={setSelectedTime}
                            >
                              <SelectTrigger className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]">
                                <SelectValue placeholder="Select time slot" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#f3d5b5] border-[#e6b8a2]">
                                {timeSlots.map((time) => (
                                  <SelectItem key={time} value={time}>
                                    {time}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </motion.div>
                      )}

                      {/* Contact Information */}
                      {selectedTime && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4 text-[#000]"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="firstName">First Name</Label>
                              <Input
                                id="firstName"
                                placeholder="Your first name"
                                className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]"
                              />
                            </div>
                            <div>
                              <Label htmlFor="lastName">
                                Last Name (Optional)
                              </Label>
                              <Input
                                id="lastName"
                                placeholder="Your last name"
                                className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]"
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="your.email@example.com"
                              className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]"
                            />
                          </div>

                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Your phone number"
                              className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]"
                            />
                          </div>

                          <div>
                            <Label htmlFor="concerns">
                              What would you like to discuss? (Optional)
                            </Label>
                            <Textarea
                              id="concerns"
                              placeholder="Brief description of what you'd like help with..."
                              className="mt-1 bg-[#e6ccb2] border-[#e6b8a2]"
                              rows={3}
                            />
                          </div>

                          <Button
                            type="submit"
                            className="w-full"
                            variant="calm"
                            size="lg"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              "Booking..."
                            ) : (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Confirm Booking
                              </>
                            )}
                          </Button>
                        </motion.div>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6  ">
              <ScrollAnimationWrapper animation="slideInRight" delay={0.2}>
                <Card className="wellness-card bg-[#95d5b2] hover:bg-[#74c69d]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#40916c]">
                      <Shield className="w-5 h-5" />
                      Privacy & Safety
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-healing-green mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">100% Confidential</p>
                        <p className="text-xs text-[#40916c]">
                          All sessions are private and secure
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-healing-green mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">
                          Licensed Professionals
                        </p>
                        <p className="text-xs text-[#40916c]">
                          Certified mental health counselors
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-healing-green mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Free for Students</p>
                        <p className="text-xs text-[#40916c]">
                          No cost mental health support
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>

              <ScrollAnimationWrapper animation="slideInRight" delay={0.4}>
                <Card className="wellness-card bg-[#48cae4] ">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#0077b6]">
                      <Phone className="w-5 h-5" />
                      Need Immediate Help?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Crisis Hotlines:</p>
                      <div className="space-y-1 text-sm text-[#0077b6]">
                        <p>🇺🇸 National: 988</p>
                        <p>🇮🇳 India: 9152987821</p>
                        <p>🌍 International: Available 24/7</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full bg-[#48cae4] "
                      size="sm"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      View All Crisis Resources
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>

              <ScrollAnimationWrapper animation="slideInRight" delay={0.6}>
                <Card className="wellness-card bg-[#ffe566] ">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#6e4c0d] ">
                      <MapPin className="w-5 h-5 text-[#6e4c0d] " />
                      Campus Locations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-[#000000] ">
                    <div>
                      <p className="font-medium text-[#6e4c0d] ">Main Campus</p>
                      <p className="text-muted-foreground">
                        Student Health Center, Room 204
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-[#6e4c0d] ">
                        North Campus
                      </p>
                      <p className="text-muted-foreground">
                        Wellness Hub, Building C
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-[#6e4c0d] ">
                        Online Sessions
                      </p>
                      <p className="text-muted-foreground">
                        Available from anywhere
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;