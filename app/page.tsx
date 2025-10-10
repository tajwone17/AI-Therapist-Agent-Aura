"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  Brain,
  
  Shield,

  Sparkles,

  Waves,

  ArrowRight,
  HeartPulse,
  Lightbulb,
  Lock,
  MessageSquareHeart,
} from "lucide-react";
import { motion, } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import React from "react";
import { Ripple } from "@/components/magicui/ripple";

export default function Home() {
  const emotions = [
    { value: 0, label: "😔 Down", color: "from-blue-500/50" },
    { value: 25, label: "😊 Content", color: "from-green-500/50" },
    { value: 50, label: "😌 Peaceful", color: "from-purple-500/50" },
    { value: 75, label: "🤗 Happy", color: "from-yellow-500/50" },
    { value: 100, label: "✨ Excited", color: "from-pink-500/50" },
  ];

  const [emotion, setEmotion] = useState(50);
  const [mounted, setMounted] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const welcomeSteps = [
    {
      title: "Hi, I`m LyraMind 👋",
      description:
        "Your AI companion for emotional well-being. I`m here to provide a safe, judgment-free space for you to express yourself.",
      icon: Waves,
    },
    {
      title: "Personalized Support 🌱",
      description:
        "I adapt to your needs and emotional state, offering evidence-based techniques and gentle guidance when you need it most.",
      icon: Brain,
    },
    {
      title: "Your Privacy Matters 🛡️",
      description:
        "Our conversations are completely private and secure. I follow strict ethical guidelines and respect your boundaries.",
      icon: Shield,
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentEmotion =
    emotions.find((em) => Math.abs(emotion - em.value) < 15) || emotions[2];

  const features = [
    {
      icon: HeartPulse,
      title: "24/7 Support",
      description: "Always here to listen and support you, any time of day",
      color: "from-rose-500/20",
      delay: 0.2,
    },
    {
      icon: Lightbulb,
      title: "Smart Insights",
      description: "Personalized guidance powered by emotional intelligence",
      color: "from-amber-500/20",
      delay: 0.4,
    },
    {
      icon: Lock,
      title: "Private & Secure",
      description: "Your conversations are always confidential and encrypted",
      color: "from-emerald-500/20",
      delay: 0.6,
    },
    {
      icon: MessageSquareHeart,
      title: "Evidence-Based",
      description: "Therapeutic techniques backed by clinical research",
      color: "from-blue-500/20",
      delay: 0.8,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] mt-16 flex items-center">
        {/* Dynamic Background with Emotion */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            className={`absolute w-[600px] h-[600px] rounded-full blur-[120px] top-0 -left-40 transition-all duration-700 ease-in-out
            bg-gradient-to-r ${currentEmotion.color} to-transparent opacity-40`}
          />
          <div className="absolute w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[100px] -bottom-20 -right-20 animate-pulse-slow" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px] top-1/4 right-1/4 animate-float" />
          <div className="absolute inset-0 bg-background/70 backdrop-blur-[100px]" />
          
          {/* Abstract shapes */}
          <div className="absolute top-[20%] left-[15%] w-24 h-24 rounded-full border border-primary/20 animate-float-slow" />
          <div className="absolute bottom-[30%] right-[15%] w-16 h-16 rounded-full border border-secondary/20 animate-float-delay" />
          <div className="absolute top-[70%] left-[60%] w-32 h-32 rounded-full border border-primary/10 animate-float-slow" />
        </div>
        
        {/* Subtle interactive ripple effect */}
        <Ripple className="opacity-40" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8 text-center lg:text-left lg:pr-8"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm font-medium border border-primary/30 bg-primary/5 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 shadow-sm">
                <Waves className="w-4 h-4 text-primary" />
                <span className="relative text-foreground/90 dark:text-foreground group-hover:text-foreground transition-colors">
                  AI-Powered Mental Health Support
                </span>
              </div>
              
              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]">
                  <span className="inline-block bg-gradient-to-r from-primary via-primary/90 to-secondary bg-clip-text text-transparent">
                    Your Personal
                  </span>
                  <br />
                  <span className="inline-block mt-2 bg-gradient-to-b from-foreground to-foreground/80 bg-clip-text text-transparent">
                    Wellness Guide
                  </span>
                </h1>
                
                <p className="max-w-[530px] text-base md:text-lg text-muted-foreground/90 leading-relaxed mx-auto lg:mx-0">
                  Experience emotional support reimagined. Our AI companion listens without judgment, understands your needs, and provides personalized guidance on your journey to wellbeing.
                </p>
              </div>
              
              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  onClick={() => setShowDialog(true)}
                  className="relative group h-[56px] px-8 rounded-xl bg-gradient-to-r from-primary via-primary/90 to-secondary hover:to-secondary/90 shadow-lg shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/30"
                >
                  <span className="relative z-10 font-medium flex items-center gap-2 text-base">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="h-[56px] px-8 rounded-xl border-primary/20 hover:bg-primary/5 text-foreground"
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </motion.div>
            
            {/* Right Column - Interactive Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: mounted ? 1 : 0, scale: mounted ? 1 : 0.95 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative z-10 lg:mt-0 mt-8"
            >
              <div className="relative rounded-2xl border border-primary/20 bg-card/30 backdrop-blur-md p-6 md:p-8 shadow-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-80" />
                
                <div className="relative z-10 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-medium text-foreground">How are you feeling today?</h3>
                    <p className="text-sm text-muted-foreground">
                      Select your mood and let us personalize your experience
                    </p>
                  </div>
                  
                  {/* Emotion Selector */}
                  <div className="grid grid-cols-5 gap-2">
                    {emotions.map((em) => (
                      <div
                        key={em.value}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 cursor-pointer
                          ${Math.abs(emotion - em.value) < 15 
                            ? `bg-primary/10 ring-1 ring-primary/30 shadow-md` 
                            : `hover:bg-primary/5`
                          }`}
                        onClick={() => setEmotion(em.value)}
                      >
                        <div className={`text-3xl transform-gpu transition-transform duration-300 ${
                          Math.abs(emotion - em.value) < 15 ? "scale-110" : "scale-100"
                        }`}>
                          {em.label.split(" ")[0]}
                        </div>
                        <div className="text-xs text-muted-foreground mt-2 font-medium">
                          {em.label.split(" ")[1]}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Enhanced slider with dynamic gradient */}
                  <div className="pt-4 pb-2 px-2">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${currentEmotion.color} to-transparent opacity-50 blur-md -z-10 rounded-full`}
                      />
                      <Slider
                        value={[emotion]}
                        onValueChange={(value) => setEmotion(value[0])}
                        min={0}
                        max={100}
                        step={1}
                        className="py-4"
                      />
                    </div>
                    
                    <div className="mt-4 text-center">
                      <p className="text-sm text-muted-foreground/90 font-medium">
                        {Math.abs(emotion - emotions[0].value) < 15 ? "Let's help you feel better today" : 
                         Math.abs(emotion - emotions[1].value) < 15 ? "Good to hear! Let's maintain this feeling" :
                         Math.abs(emotion - emotions[2].value) < 15 ? "Wonderful! Let's explore some calming exercises" :
                         Math.abs(emotion - emotions[3].value) < 15 ? "That's great! Let's build on this positivity" :
                         "Amazing! Let's channel this energy productively"}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-secondary/10 rounded-full blur-xl" />
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Enhanced scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="w-8 h-12 rounded-full border-2 border-primary/20 flex items-start justify-center p-1 hover:border-primary/40 transition-colors duration-300">
            <div className="w-1 h-3 rounded-full bg-primary/70 animate-scroll" />
          </div>
        </motion.div>
      </section>

      {/* Features Section with Enhanced Design */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-[80px]" />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 rounded-full bg-secondary/5 blur-[100px]" />
        </div>

        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16 space-y-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">
              <Sparkles className="w-4 h-4" />
              <span>Key Features</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary/90 to-secondary bg-clip-text text-transparent">
              How Lyra Supports Your Journey
            </h2>
            
            <p className="text-foreground/90 max-w-2xl mx-auto font-normal text-lg">
              Experience a new approach to emotional wellness with features designed around your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay, duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <Card className="group relative overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-300 h-full bg-card/30 backdrop-blur-md shadow-lg hover:shadow-xl hover:shadow-primary/5">
                  {/* Gradient background effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                  
                  {/* Decorative circles */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <CardHeader className="pb-3 relative z-10">
                    <div className="flex flex-col gap-3">
                      <div className="p-2.5 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors duration-300 shadow-sm">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      
                      <h3 className="font-semibold text-lg tracking-tight text-foreground">
                        {feature.title}
                      </h3>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0 relative z-10">
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <div className="mt-4 pt-4 border-t border-primary/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs text-primary/80 font-medium">Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary/80 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Welcome Dialog with modern design */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[480px] border-0 rounded-2xl bg-card/90 backdrop-blur-2xl shadow-2xl overflow-hidden p-0">
          {/* Progress Bar */}
          <div className="w-full h-1 bg-primary/10">
            <div 
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-in-out"
              style={{ width: `${(currentStep / (welcomeSteps.length - 1)) * 100}%` }}
            />
          </div>
          
          <div className="p-6 pt-8">
            <DialogHeader>
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-inner">
                  {welcomeSteps[currentStep] && (
                    <div>
                      {React.createElement(welcomeSteps[currentStep].icon, {
                        className: "w-10 h-10 text-primary",
                      })}
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <DialogTitle className="text-2xl md:text-3xl text-center font-bold">
                    {welcomeSteps[currentStep]?.title}
                  </DialogTitle>
                  
                  <DialogDescription className="text-center text-base leading-relaxed max-w-[400px] mx-auto text-muted-foreground">
                    {welcomeSteps[currentStep]?.description}
                  </DialogDescription>
                </div>
              </motion.div>
            </DialogHeader>
            
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-primary/10">
              {/* Step indicators */}
              <div className="flex gap-1.5">
                {welcomeSteps.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentStep 
                        ? "bg-gradient-to-r from-primary to-secondary w-8" 
                        : index < currentStep 
                          ? "bg-primary/60"
                          : "bg-primary/20"
                    }`}
                    onClick={() => setCurrentStep(index)}
                  />
                ))}
              </div>
              
              {/* Navigation buttons */}
              <div className="flex items-center gap-2">
                {currentStep > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep(c => c - 1)}
                    className="text-muted-foreground hover:text-foreground transition-colors px-3"
                  >
                    Back
                  </Button>
                )}
                
                <Button
                  onClick={() => {
                    if (currentStep < welcomeSteps.length - 1) {
                      setCurrentStep((c) => c + 1);
                    } else {
                      setShowDialog(false);
                      setCurrentStep(0);
                      // Here you would navigate to the chat interface
                    }
                  }}
                  className="relative group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 shadow-md shadow-primary/10 px-6 rounded-xl"
                >
                  <span className="flex items-center gap-2 font-medium">
                    {currentStep === welcomeSteps.length - 1 ? (
                      <>
                        Let`s Begin
                        <Sparkles className="w-4 h-4 animate-pulse" />
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </span>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
        </DialogContent>
      </Dialog>

      {/* Add a testimonials or additional info section here */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center justify-center">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30" />
            <span className="mx-4 text-sm font-medium text-primary/80">JOIN THOUSANDS OF USERS</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30" />
          </div>
          
          <h2 className="mt-6 text-2xl md:text-3xl font-semibold text-center">
            Start your wellness journey today
          </h2>
        </div>
      </section>

      {/* Add custom animations to globals.css */}
    </div>
  );
}