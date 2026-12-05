import type { BlogPost } from "./blogTopics"
import { getAllWikiPlants, type WikiPlant } from "./wikiData"

const SPECIES_ALIASES: Array<{ wikiSlug: string; needles: string[] }> = [
  { wikiSlug: "سانسوریا", needles: ["سانسوریا", "sansevieria", "snake plant", "snake-plant"] },
  { wikiSlug: "پتوس", needles: ["پتوس", "پوتوس", "pothos"] },
  { wikiSlug: "زامیفولیا", needles: ["زامیفولیا", "زاموفیلیا", "zz plant", "zz-plant"] },
  { wikiSlug: "برگ-انجیری", needles: ["برگ انجیری", "مونسترا", "مانسترا", "monstera"] },
  { wikiSlug: "فیکوس-لیراتا", needles: ["فیکوس لیراتا", "برگ ویولونی", "برگ ویلونی", "fiddle leaf"] },
  { wikiSlug: "فیکوس", needles: ["فیکوس الاستیکا", "فیکوس بلک", "فیکوس شرابی", "rubber tree"] },
  { wikiSlug: "بنجامین", needles: ["بنجامین", "فیکوس بنجامین", "benjamina", "weeping fig"] },
  { wikiSlug: "آگلونما", needles: ["آگلونما", "aglaonema"] },
  { wikiSlug: "یوکا", needles: ["یوکا", "yucca"] },
  { wikiSlug: "دیفن-باخیا", needles: ["دیفن باخیا", "dieffenbachia"] },
  { wikiSlug: "شفلرا", needles: ["شفلرا", "schefflera"] },
  { wikiSlug: "کالانکوئه", needles: ["کالانکوئه", "kalanchoe"] },
  { wikiSlug: "قاشقی", needles: ["پپرومیا", "قاشقی", "peperomia"] },
  { wikiSlug: "اسپاتی-فیلوم", needles: ["اسپاتی فیلوم", "اسپاتی", "peace lily", "spathiphyllum"] },
  { wikiSlug: "گندمی", needles: ["گندمی", "spider plant"] },
  { wikiSlug: "برگ-عبایی", needles: ["برگ عبایی", "aspidistra", "cast iron"] },
  { wikiSlug: "سینگونیوم", needles: ["سینگونیوم", "پنجه غازی", "syngonium"] },
  { wikiSlug: "کالاتیا", needles: ["کالاتیا", "گیاه دعاگو", "calathea"] },
  { wikiSlug: "کروتون", needles: ["کروتون", "croton"] },
  { wikiSlug: "ارکیده", needles: ["ارکیده", "فالانوپسیس", "orchid", "phalaenopsis"] },
  { wikiSlug: "آلوئه-ورا", needles: ["آلوئه ورا", "aloe vera"] },
  { wikiSlug: "نخل-مرداب", needles: ["نخل مرداب", "پنجه کلاغی", "umbrella palm"] },
  { wikiSlug: "بنسای", needles: ["بنسای", "بونسای", "جنسینگ", "bonsai"] },
  { wikiSlug: "حسن-یوسف", needles: ["حسن یوسف", "coleus"] },
  { wikiSlug: "آنتوریوم", needles: ["آنتوریوم", "فلامینگو", "anthurium"] },
]

function norm(s: string): string {
  return s.replace(/\u200c/g, " ").replace(/-/g, " ").toLowerCase()
}

export function getMatchingWikiPlantForPost(post: Pick<BlogPost, "slug" | "title" | "primaryKeyword" | "keywords">): WikiPlant | undefined {
  const haystack = norm(
    `${post.slug} ${post.primaryKeyword} ${post.title} ${post.keywords.join(" ")}`
  )
  const plants = getAllWikiPlants()

  for (const entry of SPECIES_ALIASES) {
    if (entry.needles.some((needle) => haystack.includes(norm(needle)))) {
      const match = plants.find((p) => p.slug === entry.wikiSlug)
      if (match) return match
    }
  }
  return undefined
}

export function getBlogCoverImage(
  post: Pick<BlogPost, "slug" | "title" | "primaryKeyword" | "keywords" | "cluster">
): string {
  const wikiMatch = getMatchingWikiPlantForPost(post)
  if (wikiMatch) {
    return wikiMatch.coverImage
  }

  const haystack = norm(`${post.slug} ${post.title}`)
  if (
    post.cluster === "diagnosis" ||
    haystack.includes("درمان") ||
    haystack.includes("آفت") ||
    haystack.includes("شپشک") ||
    haystack.includes("زرد") ||
    haystack.includes("لکه") ||
    haystack.includes("پشه") ||
    haystack.includes("سفیدک") ||
    haystack.includes("pest") ||
    haystack.includes("yellow") ||
    haystack.includes("brown")
  ) {
    return "/images/blog/plant-diagnosis.jpg"
  }

  if (
    haystack.includes("تکثیر") ||
    haystack.includes("قلمه") ||
    haystack.includes("هیدروپونیک") ||
    haystack.includes("propagation") ||
    haystack.includes("hydroponic")
  ) {
    return "/images/blog/propagation.jpg"
  }

  if (
    haystack.includes("خاک") ||
    haystack.includes("گلدان") ||
    haystack.includes("کود") ||
    haystack.includes("لیکا") ||
    haystack.includes("اسیدیته") ||
    haystack.includes("soil") ||
    haystack.includes("repot") ||
    haystack.includes("fertiliz")
  ) {
    return "/images/blog/soil-repotting.jpg"
  }

  return "/images/blog/houseplant-care.jpg"
}
