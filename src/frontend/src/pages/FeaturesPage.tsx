import RevealOnScroll from '../components/motion/RevealOnScroll';
import FeatureSection from '../components/features/FeatureSection';
import { featureAssets } from '../components/features/featureAssets';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Advanced <span className="text-neon-cyan">Features</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Experience the cutting-edge technology that powers the future of electric mobility
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 space-y-32">
          <FeatureSection
            title="EV Charging Solutions"
            description="Our advanced charging infrastructure ensures you're never far from a power source. With ultra-fast charging capabilities, you can add 200 miles of range in just 15 minutes. Our network of charging stations spans across the country, and our home charging solutions integrate seamlessly with your smart home system."
            features={[
              'Ultra-fast 350kW charging',
              'Home charging integration',
              'Nationwide charging network',
              'Smart charging scheduling',
            ]}
            icon={featureAssets.charging}
            reverse={false}
          />

          <FeatureSection
            title="Smart Dashboard Technology"
            description="Experience the future of in-car technology with our AI-powered smart dashboard. The intuitive interface adapts to your preferences, providing real-time information about your vehicle's performance, navigation, and entertainment. Voice commands and gesture controls make every interaction effortless."
            features={[
              '17-inch touchscreen display',
              'AI-powered voice assistant',
              'Real-time performance metrics',
              'Seamless smartphone integration',
            ]}
            icon={featureAssets.dashboard}
            reverse={true}
          />

          <FeatureSection
            title="Autonomous Driving Features"
            description="Our advanced autonomous driving system uses a combination of cameras, radar, and ultrasonic sensors to provide a safe and comfortable driving experience. From highway autopilot to self-parking, our vehicles are equipped with the latest in autonomous technology."
            features={[
              'Full Self-Driving capability',
              'Navigate on Autopilot',
              'Auto Lane Change',
              'Smart Summon parking',
            ]}
            icon={featureAssets.autonomy}
            reverse={false}
          />

          <FeatureSection
            title="Battery Safety & Fast Charging"
            description="Safety is our top priority. Our battery management system constantly monitors and optimizes performance while protecting against overheating and overcharging. With multiple layers of protection and advanced thermal management, you can drive with complete peace of mind."
            features={[
              'Multi-layer battery protection',
              'Advanced thermal management',
              'Fire-resistant battery design',
              '15-year battery warranty',
            ]}
            icon={featureAssets.batterySafety}
            reverse={true}
          />
        </div>
      </section>
    </div>
  );
}
