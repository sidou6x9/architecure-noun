import { Mail, MapPin, Phone } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Contact Us | ARCHIFORM",
  description: "Get in touch with our team to discuss your architectural project or inquire about our services.",
}

export default function ContactPage() {
  return (
    <>
      <main className="flex-1">
        <div className="container px-4 md:px-6">
          <PageHeader
            title="Contact Us"
            description="Get in touch with our team to discuss your project or inquire about our services."
            breadcrumbItems={[{ label: "Contact" }]}
            className="py-10 md:py-16"
          />
        </div>

        <div className="container px-4 pb-16 md:px-6 md:pb-24">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h2 className="text-2xl font-bold">Get in Touch</h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>
            </div>
            <div className="space-y-8">
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h2 className="text-2xl font-bold">Contact Information</h2>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Main Office</h3>
                      <p className="text-muted-foreground">123 Architecture St, Design District</p>
                      <p className="text-muted-foreground">Chicago, IL 12345</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-muted-foreground">(123) 456-7890</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">info@archiform.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h2 className="text-2xl font-bold">Office Hours</h2>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>By appointment only</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              <div className="aspect-video overflow-hidden rounded-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.1230549860054!2d-87.63126548418834!3d41.89021237922149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cb1c63b029f%3A0x3ef9184b83d0ebfe!2sChicago%2C%20IL!5e0!3m2!1sen!2sus!4v1651245244712!5m2!1sen!2sus"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                  title="Office Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
