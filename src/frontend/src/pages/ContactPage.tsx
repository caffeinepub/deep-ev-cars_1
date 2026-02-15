import RevealOnScroll from '../components/motion/RevealOnScroll';
import ContactForm from '../components/contact/ContactForm';
import SocialIcons from '../components/contact/SocialIcons';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SITE_NAME } from '../config/site';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Get in <span className="text-neon-cyan">Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon
                as possible.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <RevealOnScroll>
              <div>
                <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </RevealOnScroll>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              <RevealOnScroll delay={0.2}>
                <div>
                  <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50">
                      <MapPin className="w-6 h-6 text-neon-cyan shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Address</div>
                        <div className="text-muted-foreground">
                          Coimbatore, Tamil Nadu
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50">
                      <Phone className="w-6 h-6 text-neon-cyan shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Phone</div>
                        <div className="text-muted-foreground">9994315***</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50">
                      <Mail className="w-6 h-6 text-neon-cyan shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Email</div>
                        <div className="text-muted-foreground">deepu060204@web.com</div>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.3}>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Find Us</h3>
                  <div className="rounded-xl overflow-hidden border border-border/50 h-64">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0977736788845!2d-122.41941492346444!3d37.77492971267898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${SITE_NAME} Location`}
                    />
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.4}>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
                  <SocialIcons />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
