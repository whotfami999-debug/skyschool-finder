import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Globe, Heart, Plane, Shield, Target } from "lucide-react";
import { motion } from "motion/react";

const TEAM = [
  {
    name: "Alex Rivera",
    role: "Co-founder & CPL holder",
    bio: "Trained in 3 countries before finding his school. Built SkySchool Finder to solve that problem.",
  },
  {
    name: "Priya Nair",
    role: "Head of Data & Partnerships",
    bio: "Aviation industry analyst with 8 years of school evaluation experience across EASA and FAA regions.",
  },
  {
    name: "Sam O'Brien",
    role: "Product & Engineering",
    bio: "Full-stack engineer and private pilot who believes transparency in education changes lives.",
  },
];

const VALUES = [
  {
    icon: Target,
    title: "Transparency First",
    description:
      "We display real costs, real pass rates, and honest efficiency ratings — no marketing fluff.",
  },
  {
    icon: Globe,
    title: "Truly Global",
    description:
      "Every region, every certification standard. Our data spans FAA, EASA, CASA, DGCA, and more.",
  },
  {
    icon: Shield,
    title: "Accuracy Commitment",
    description:
      "We verify data directly with schools and update listings every quarter.",
  },
  {
    icon: Heart,
    title: "Pilot-Built",
    description:
      "Created by people who navigated the same confusing, expensive journey you're starting.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col" data-ocid="about.page">
      {/* Hero */}
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4"
          >
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-2xl sky-gradient flex items-center justify-center shadow-md">
                <Plane size={32} className="text-white rotate-45" />
              </div>
            </div>
            <h1 className="font-display font-bold text-4xl text-foreground">
              About SkySchool Finder
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're a team of pilots and engineers who spent years wishing a
              tool like this existed. So we built it — for every aspiring
              aviator worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
          >
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">
                Our Mission
              </p>
              <h2 className="font-display font-bold text-3xl text-foreground">
                Make Flight Training Accessible to Everyone
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The global aviation industry needs 600,000 new pilots in the
                next 20 years. Yet the path to becoming one is unnecessarily
                opaque — costs are hidden, quality is hard to compare, and
                financing options are buried in PDFs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                SkySchool Finder changes that. We aggregate, verify, and display
                the data that matters most: efficiency ratings, program costs in
                your currency, and financing options — all on one card.
              </p>
              <Button asChild data-ocid="about.mission.browse_button">
                <Link to="/schools">
                  Browse Schools <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Schools Listed", value: "200+" },
                { label: "Countries Covered", value: "40+" },
                { label: "Pilots Helped", value: "12,000+" },
                { label: "Data Points/School", value: "35+" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="bg-card border border-border rounded-xl p-5 text-center"
                >
                  <p className="font-display font-bold text-2xl text-primary">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 border-t border-border py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-2xl text-foreground">
              Our Values
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="card-elevated">
                  <CardContent className="p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">
                        {title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background border-t border-border py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-2xl text-foreground">
              The Team
            </h2>
            <p className="text-muted-foreground mt-2">
              Pilots and engineers who've lived this journey.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEAM.map(({ name, role, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                data-ocid={`about.team.item.${i + 1}`}
              >
                <Card className="card-elevated text-center">
                  <CardContent className="p-6 space-y-3">
                    <div className="w-12 h-12 rounded-full sky-gradient mx-auto flex items-center justify-center">
                      <span className="font-display font-bold text-white text-lg">
                        {name[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground">
                        {name}
                      </h3>
                      <p className="text-xs text-primary font-medium mt-0.5">
                        {role}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
