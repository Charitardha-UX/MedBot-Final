import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">About MedBot</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Your trusted companion for reliable healthcare guidance and medical information.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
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
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed space-y-4">
              <p>
                MedBot was created with a simple yet powerful mission: to make reliable healthcare information
                accessible to everyone, anytime, anywhere. We believe that informed patients make better health
                decisions and lead healthier lives.
              </p>
              <p>
                Our AI-powered assistant provides evidence-based health guidance, symptom checking, and medication
                information to help you understand your health better. We bridge the gap between medical appointments,
                offering support when you need quick answers to health questions.
              </p>
              <p>
                While we provide valuable health insights, we always emphasize the importance of professional medical
                care. MedBot is designed to complement, not replace, the relationship between you and your healthcare
                providers.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Medical Disclaimer */}
        <section className="mb-12">
          <Card className="border-destructive/20 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3 text-destructive">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                Important Medical Disclaimer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background/50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-lg">Not a Substitute for Professional Medical Advice</h3>
                <p className="leading-relaxed">
                  MedBot provides general health information for educational purposes only. The information provided by
                  our AI assistant is not intended to be a substitute for professional medical advice, diagnosis, or
                  treatment.
                </p>
              </div>

              <div className="bg-background/50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-lg">Always Consult Healthcare Professionals</h3>
                <p className="leading-relaxed">
                  Always seek the advice of your physician or other qualified health provider with any questions you may
                  have regarding a medical condition. Never disregard professional medical advice or delay in seeking it
                  because of something you have read or learned from MedBot.
                </p>
              </div>

              <div className="bg-background/50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-lg">Emergency Situations</h3>
                <p className="leading-relaxed">
                  If you think you may have a medical emergency, call your doctor or emergency services immediately.
                  MedBot is not designed for emergency situations and should never be used in place of emergency medical
                  care.
                </p>
              </div>

              <div className="bg-background/50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-lg">Accuracy and Reliability</h3>
                <p className="leading-relaxed">
                  While we strive to provide accurate and up-to-date information, medical knowledge is constantly
                  evolving. The information provided by MedBot may not reflect the most current medical developments and
                  should not be considered complete or definitive.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Section */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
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
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                We value your feedback and are here to help. If you have questions about MedBot, suggestions for
                improvement, or need technical support, please don't hesitate to reach out.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">General Inquiries</h3>
                  <p className="text-muted-foreground">For general questions about MedBot and our services.</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    <svg
                      className="h-4 w-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    info@medbot.com
                  </Button>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Technical Support</h3>
                  <p className="text-muted-foreground">Need help with the app or experiencing technical issues?</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    <svg
                      className="h-4 w-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25z"
                      />
                    </svg>
                    support@medbot.com
                  </Button>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Response Time:</strong> We typically respond to inquiries within 24-48 hours during business
                  days. For urgent technical issues, please include "URGENT" in your subject line.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
