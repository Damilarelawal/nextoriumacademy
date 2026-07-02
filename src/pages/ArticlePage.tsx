import { Helmet } from "react-helmet-async";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { getArticleBySlug, getRelatedArticles } from "@/data/articles";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import ArticleTTS from "@/components/ArticleTTS";
import ShareButtons from "@/components/ShareButtons";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import blogHeroImg from "@/assets/blog-hero.jpg";
import { getOptimizedImageUrl } from "@/lib/images";

const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!article) {
    return (
      <main className="section-padding text-center">
        <h1 className="text-3xl font-heading font-bold mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
        <Link to="/blog" className="text-accent font-medium hover:underline">← Back to Blog</Link>
      </main>
    );
  }

  const related = getRelatedArticles(article);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const siteUrl = "https://nextorium-future-spark.lovable.app";
  const canonicalUrl = `${siteUrl}/blog/${article.slug}`;
  const absoluteImage = article.image.startsWith("http") ? article.image : `${siteUrl}${article.image}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    image: [absoluteImage],
    datePublished: article.date,
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "Organization",
      name: "Nextorium Academy Consult",
    },
    mainEntityOfPage: canonicalUrl,
    keywords: article.tags.join(", "),
  };

  return (
    <>
      <Helmet>
        <title>{article ? article.title : "Article Not Found — Nextorium"}</title>
        <meta name="description" content={article ? article.summary : "The article you're looking for doesn't exist."} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.summary} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={absoluteImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.summary} />
        <meta name="twitter:image" content={absoluteImage} />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Helmet>
      <ReadingProgressBar />
      <main>
        {/* Header image */}
        <div className="w-full aspect-[16/9] sm:aspect-[3/1] overflow-hidden relative">
          <img
            src={getOptimizedImageUrl(article.image, 1440, 68)}
            alt={article.title}
            className="w-full h-full object-cover"
            width={1440}
            height={480}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = blogHeroImg; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        {/* Article content */}
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-20 relative z-10">
          <article className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="mb-6">
              <button onClick={() => navigate("/blog")} className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-1 mb-6">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
              </button>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">{article.category}</span>
                {article.tags.map(tag => (
                  <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-4">{article.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">{article.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div>
                    <span className="font-semibold text-foreground block">{article.author}</span>
                    <span className="text-xs">{article.authorRole}</span>
                  </div>
                  <span className="text-border">|</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{article.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime}</span>
                </div>
                <ShareButtons title={article.title} url={url} />
              </div>
            </div>

            {/* TTS Player */}
            <div className="mb-8">
              <ArticleTTS text={article.content} />
            </div>

            {/* Content */}
            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none
              prose-headings:font-heading prose-headings:text-foreground prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-10 sm:prose-h2:mt-14 prose-h2:mb-4 sm:prose-h2:mb-5 prose-h2:leading-snug
              prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 sm:prose-h3:mt-10 prose-h3:mb-3 sm:prose-h3:mb-4 prose-h3:leading-snug
              prose-p:text-foreground/80 prose-p:leading-[1.8] prose-p:my-5 sm:prose-p:my-6 prose-p:text-base sm:prose-p:text-[1.075rem]
              prose-blockquote:border-l-4 prose-blockquote:border-l-accent prose-blockquote:bg-muted/40 prose-blockquote:py-3 sm:prose-blockquote:py-4 prose-blockquote:px-5 sm:prose-blockquote:px-6 prose-blockquote:my-6 sm:prose-blockquote:my-8 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-foreground/90
              prose-strong:text-foreground prose-strong:font-semibold
              prose-ul:my-5 sm:prose-ul:my-6 prose-ul:space-y-2 prose-ol:my-5 sm:prose-ol:my-6 prose-ol:space-y-2 prose-ul:pl-5 prose-ol:pl-5
              prose-li:text-foreground/80 prose-li:leading-[1.8] prose-li:my-2
              prose-img:rounded-xl prose-img:my-6 sm:prose-img:my-8
              prose-hr:my-8 sm:prose-hr:my-12 prose-hr:border-border
              prose-a:text-accent prose-a:font-medium prose-a:no-underline hover:prose-a:underline
            ">
              <ReactMarkdown>{article.content}</ReactMarkdown>
            </div>

            {/* Bottom share */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-border">
              <span className="text-sm text-muted-foreground">Share this article</span>
              <ShareButtons title={article.title} url={url} />
            </div>
          </article>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="section-padding bg-muted/50 mt-16">
            <div className="container-wide mx-auto">
              <AnimatedSection>
                <h2 className="text-2xl font-heading font-bold mb-8">Related Articles</h2>
              </AnimatedSection>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((post, i) => (
                  <AnimatedSection key={post.id} delay={i * 0.1}>
                    <Link to={`/blog/${post.slug}`} className="group block h-full">
                      <div className="premium-card p-0 overflow-hidden h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={getOptimizedImageUrl(post.image, 520, 62)}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                            decoding="async"
                            width={520}
                            height={325}
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = blogHeroImg; }}
                          />
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <span className="text-xs font-medium text-accent mb-2">{post.category}</span>
                          <h3 className="font-heading font-semibold text-base mb-2 group-hover:text-accent transition-colors">{post.title}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-auto pt-3">
                            <span>{post.author}</span><span>·</span><span>{post.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <CTASection />
      </main>
    </>
  );
};

export default ArticlePage;
