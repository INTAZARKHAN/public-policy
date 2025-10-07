import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PolicyCard from "@/components/PolicyCard";

export default function HomePage() {
  return (
    <>
      {/* Hero Header */}
      <Header />

      {/* Intro Section */}
      <section className="text-center max-w-3xl mx-auto mt-16 mb-10 px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-blue-800 mb-4">
          Building a Transparent and Progressive Nation
        </h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Our mission is to design and implement public policies that promote
          transparency, inclusivity, and sustainable growth — empowering every
          citizen to participate in shaping the nation’s future.
        </p>
      </section>

      {/* Policy Cards Section */}
      <main className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <PolicyCard
          title="Digital Transformation"
          description="Empowering citizens through innovative e-governance and digital access to public services."
          category="Technology"
        />
        <PolicyCard
          title="Green Policy"
          description="Driving environmental protection, climate resilience, and renewable energy programs."
          category="Environment"
        />
        <PolicyCard
          title="Economic Growth Plan"
          description="Supporting entrepreneurs and boosting national productivity for a sustainable economy."
          category="Economy"
        />
        <PolicyCard
          title="Education Modernization"
          description="Implementing smart learning systems and equitable access to quality education."
          category="Education"
        />
        <PolicyCard
          title="Healthcare Reform"
          description="Expanding public healthcare access and introducing digital patient management systems."
          category="Health"
        />
        <PolicyCard
          title="Infrastructure Vision 2030"
          description="Investing in smart transportation and next-generation urban development."
          category="Infrastructure"
        />
      </main>

      {/* Call-to-Action Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-20 text-center mt-12">
        <h3 className="text-3xl font-semibold mb-4">
          Join Us in Shaping the Future
        </h3>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Stay updated with new policies and national initiatives that are
          making a difference across the country.
        </p>
        <a
          href="/contact"
          className="bg-white text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-blue-100 transition"
        >
          Contact the Policy Team
        </a>
      </section>

      <Footer />
    </>
  );
}
