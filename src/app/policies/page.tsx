import PolicyCard from "@/components/PolicyCard";

export default function PoliciesPage() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-8">Our Policies</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <PolicyCard
          title="Healthcare Reform"
          description="Improving accessibility and affordability of public healthcare."
          category="Health"
        />
        <PolicyCard
          title="Education Modernization"
          description="Implementing modern learning frameworks across institutions."
          category="Education"
        />
        <PolicyCard
          title="Infrastructure Development"
          description="Expanding road and transport facilities nationwide."
          category="Infrastructure"
        />
      </div>
    </section>
  );
}
