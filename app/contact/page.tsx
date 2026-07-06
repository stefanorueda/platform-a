import { Mail, MapPin, Phone } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Contact us</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Questions about Platform A, pricing, or partnerships? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "hello@platforma.com" },
              { icon: Phone, label: "Phone", value: "(555) 123-4567" },
              { icon: MapPin, label: "Office", value: "Denver, CO" },
            ].map((item) => (
              <Card key={item.label}>
                <CardContent className="flex items-center gap-4 pt-6">
                  <item.icon className="h-5 w-5 text-pa-accent" />
                  <div>
                    <p className="text-sm font-medium text-pa-text">{item.label}</p>
                    <p className="text-sm text-pa-text-sec">{item.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="How can we help?" required />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={5} placeholder="Tell us more..." required />
                </div>
                <Button type="submit">Send message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-2xl font-bold text-pa-text">Enterprise & partnerships</h2>
          <p className="mx-auto mt-3 max-w-lg text-pa-text-sec">
            Interested in SiteProof integration, volume licensing, or supplier network partnerships? Reach out and our team will follow up within one business day.
          </p>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
