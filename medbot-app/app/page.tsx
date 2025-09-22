import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">Your Trusted Medical Assistant</h1>
        <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
          Get reliable healthcare guidance with AI-powered symptom checking, quick medical advice, and medication
          tracking - all in one place.
        </p>
        <Button asChild size="lg" className="text-lg px-8 py-3">
          <Link href="/chat">Try the Chatbot</Link>
        </Button>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How MedBot Can Help You</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <CardTitle>Symptoms Checker</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Describe your symptoms and get preliminary insights about potential conditions and when to seek medical
                care.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <CardTitle>Quick Advice</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get instant answers to common health questions and learn about preventive care and wellness tips.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <CardTitle>Track Medications</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Keep track of your medications, dosages, and schedules. Get reminders and information about drug
                interactions.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Is MedBot a replacement for seeing a doctor?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                No, MedBot is designed to provide general health information and guidance. It should never replace
                professional medical advice, diagnosis, or treatment. Always consult with a healthcare professional for
                serious health concerns.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">How accurate is the symptom checker?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Our symptom checker uses evidence-based medical knowledge to provide preliminary insights. However, it's
                not a diagnostic tool and should be used as a starting point for understanding your symptoms before
                consulting a healthcare provider.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Is my health information secure?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Yes, we take your privacy seriously. All conversations are encrypted and we follow strict data
                protection protocols. We do not store personal health information without your explicit consent.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
