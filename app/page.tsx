import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle,
  BarChart3,
  Bell,
  FileText,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
            <span className="text-xl font-bold text-gray-900">JobTrack</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#features"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="#pricing"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Pricing
            </Link>
          </div>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href={"/add-job"}>Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Track Your Job Applications
            <span className="text-blue-600 block">Like a Pro</span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Organize, track, and manage your job search all in one place. Never
            miss a follow-up and land your dream job faster with our intuitive
            tracking system.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              asChild
            >
              <Link href={"/add-job"}>
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg font-semibold rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-all duration-200"
            >
              Watch Demo
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="mt-16">
            <p className="text-gray-500 text-sm mb-6">
              Trusted by thousands of job seekers worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-gray-700 font-semibold">Google</div>
              <div className="text-gray-700 font-semibold">Microsoft</div>
              <div className="text-gray-700 font-semibold">Amazon</div>
              <div className="text-gray-700 font-semibold">Netflix</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section
        id="features"
        className="container mx-auto px-6 py-20 bg-white rounded-3xl m-6"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Everything You Need for Your Job Search
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileText className="h-8 w-8 text-blue-600" />,
                title: "Application Tracking",
                description:
                  "Track every application with company details, position, and status updates.",
              },
              {
                icon: <Bell className="h-8 w-8 text-blue-600" />,
                title: "Smart Reminders",
                description:
                  "Get timely reminders for follow-ups, interviews, and important deadlines.",
              },
              {
                icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
                title: "Progress Analytics",
                description:
                  "Visualize your job search progress with detailed insights and metrics.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Job Search?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of successful job seekers who found their dream jobs
            with JobTrack.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg"
            >
              Start Tracking Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Benefits List */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              "No credit card required",
              "Free forever plan",
              "Setup in 2 minutes",
            ].map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
              <span className="text-lg font-bold text-gray-900">JobTrack</span>
            </div>
            <div className="text-gray-500 text-sm">
              © 2024 JobTrack. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
