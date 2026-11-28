import { Link } from "wouter";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { blogArticles } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function LearningSection() {
  return (
    <Section>
      <SectionHeader
        title="Learn From Our Playbook"
        description="We share the same frameworks and thinking we use with our clients — openly."
        centered
      />

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {blogArticles.slice(0, 4).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/learning">
          <Button variant="outline" data-testid="button-learning-cta">
            Read the blog
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </Section>
  );
}
