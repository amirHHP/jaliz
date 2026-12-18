import { Metadata } from "next"
import { notFound } from "next/navigation"
import { blogPosts } from "@/lib/blogData"
import { BlogPostClient } from "./BlogPostClient"
import {
  BLOG_SITE_URL,
  blogCanonicalUrl,
  getAlternatePost,
  getRelatedPosts,
} from "@/lib/blogTopics"
import { generateHowToSchema, isTutorialPost } from "@/lib/blogHowTo"
import { getBlogCoverImage, getMatchingWikiPlantForPost } from "@/lib/seo-links"
import { getEnglishWikiSlugForPersianSlug } from "@/lib/wikiEnglish"

interface Props {
  params: Promise<{ slug: string }>
}

function findPost(slug: string) {
  const decodedSlug = decodeURIComponent(slug)
  return blogPosts.find((p) => p.slug === decodedSlug)
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = findPost(slug)

  if (!post) {
    return { title: "مطلب یافت نشد" }
  }

  const description = post.description.slice(0, 160)
  const canonical = blogCanonicalUrl(post.slug)
  const alternate = getAlternatePost(post, blogPosts)
  const coverImage = getBlogCoverImage(post)
  const coverImageUrl = `${BLOG_SITE_URL}${coverImage}`
  const isEn = post.lang === "en"
  const fullSocialTitle = isEn ? `${post.title} | Jaliz` : `${post.title} | جالیز`

  const languages: Record<string, string> = isEn
    ? { en: canonical }
    : { "fa-IR": canonical, "x-default": canonical }

  if (alternate && alternate.lang !== post.lang) {
    const altUrl = blogCanonicalUrl(alternate.slug)
    if (alternate.lang === "en") {
      languages["en"] = altUrl
      languages["en-US"] = altUrl
    } else {
      languages["fa-IR"] = altUrl
      languages["x-default"] = altUrl
    }
  }

  return {
    title: isEn ? { absolute: fullSocialTitle } : post.title,
    description,
    keywords: post.keywords,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: fullSocialTitle,
      description,
      type: "article",
      publishedTime: post.publishedAtIso,
      authors: [post.author],
      locale: isEn ? "en_US" : "fa_IR",
      siteName: isEn ? "Jaliz" : "جالیز",
      url: canonical,
      images: [
        {
          url: coverImageUrl,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [coverImageUrl],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = findPost(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post, blogPosts, 2)
  const canonical = blogCanonicalUrl(post.slug)
  const inLanguage = post.lang === "fa" ? "fa-IR" : "en-US"
  const coverImage = getBlogCoverImage(post)
  const coverImageUrl = `${BLOG_SITE_URL}${coverImage}`
  const matchingWiki = getMatchingWikiPlantForPost(post)
  const alternate = getAlternatePost(post, blogPosts)

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "Article",
      headline: post.title,
      description: post.description,
      image: [coverImageUrl],
      datePublished: post.publishedAtIso,
      inLanguage,
      mainEntityOfPage: canonical,
      author: {
        "@type": "Person",
        name: post.author,
      },
      publisher: {
        "@type": "Organization",
        name: post.lang === "en" ? "Jaliz" : "جالیز | Jaliz",
        logo: {
          "@type": "ImageObject",
          url: `${BLOG_SITE_URL}/icons/icon-192x192.png`,
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: post.lang === "fa" ? "خانه" : "Home",
          item: post.lang === "en" ? `${BLOG_SITE_URL}/en` : BLOG_SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: post.lang === "fa" ? "وبلاگ" : "Blog",
          item: post.lang === "en" ? `${BLOG_SITE_URL}/en/blog` : `${BLOG_SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: canonical,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ]

  if (isTutorialPost(post)) {
    const howToSchema = generateHowToSchema(post, canonical)
    if (howToSchema) {
      graph.push(howToSchema as unknown as Record<string, unknown>)
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostClient
        post={post}
        relatedPosts={relatedPosts}
        coverImage={coverImage}
        matchingWikiPlant={
          matchingWiki
            ? {
                slug: matchingWiki.slug,
                nameFa: matchingWiki.nameFa,
                nameEn: matchingWiki.nameEn,
                difficulty: matchingWiki.difficulty,
                defaultIntervalDays: matchingWiki.care.watering.defaultIntervalDays,
              }
            : undefined
        }
        matchingEnglishWikiSlug={
          matchingWiki ? getEnglishWikiSlugForPersianSlug(matchingWiki.slug) : undefined
        }
        alternatePost={
          alternate
            ? {
                slug: alternate.slug,
                title: alternate.title,
                lang: alternate.lang,
              }
            : undefined
        }
      />
    </>
  )
}
