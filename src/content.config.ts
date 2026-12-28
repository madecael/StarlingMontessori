import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const imagePath = z
  .string()
  .regex(/^\/images\//, "image path must start with /images/");

// Team photo cards — used on the careers page, the Primary page and the Primary landing page.
const teamPhotosBlock = z.object({
  type: z.literal("teamPhotos"),
  eyebrow: z.string(),
  title: z.string(),
  intro: z.string().optional(),
  photos: z
    .array(
      z.object({
        photo: imagePath,
        alt: z.string(),
        label: z.string(),
        caption: z.string(),
        names: z.string().optional(),
      }),
    )
    .min(1)
    .max(4),
});

// People with a photo, role and short bio, grouped by classroom (About page).
const staffBiosBlock = z.object({
  type: z.literal("staffBios"),
  eyebrow: z.string(),
  title: z.string(),
  intro: z.string().optional(),
  groups: z
    .array(
      z.object({
        label: z.string(),
        people: z
          .array(
            z.object({
              name: z.string(),
              role: z.string(),
              bio: z.string(),
              photo: imagePath.optional(),
              photoAlt: z.string().optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

const cta = z.object({
  label: z.string(),
  href: z.string(),
  variant: z.enum(["primary", "pearly", "outline", "ghost"]).default("primary"),
});

const settings = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/settings" }),
  schema: z.object({
    schoolName: z.string(),
    phone: z.string(),
    email: z.string().email(),
    address: z.object({
      line1: z.string(),
      city: z.string(),
      state: z.string(),
      zip: z.string(),
    }),
    hours: z.object({
      display: z.string(),
      openingHours: z.string(), // schema.org format e.g. "Mo-Fr 08:00-17:00"
    }).optional(),
    bookingUrlToddler: z.string().url().optional(),
    bookingUrlPrimary: z.string().url().optional(),
    bookingUrlOpenHouse: z.string().url().optional(),
    applyUrl: z.string().url().optional(),
    ga4Id: z.string().optional(),
    gtmId: z.string().optional(),
    clarityProjectId: z.string().optional(),
    googlePlaceId: z.string().optional(),
    resendFromAddress: z.string().email(),
    tourEmailRecipient: z.string().email(),
  }),
});

const landing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/landing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    persona: z.enum(["sarah", "davidmaya", "general"]),
    eyebrow: z.string(),
    heroHeadline: z.string(),
    heroHeadlineHighlight: z.string().optional(),
    heroSubhead: z.string(),
    heroPhoto: imagePath,
    heroAlt: z.string().optional(),
    heroLocation: z.string(),
    heroCTAs: z.array(cta).max(2).default([]),
    sessions: z.array(z.object({ date: z.string(), time: z.string() })).optional(),
    sessionsLabel: z.string().optional(),
    // Shown in the hero dates box when there are no sessions to list.
    sessionsNote: z.object({ title: z.string(), body: z.string().optional() }).optional(),
    sessionsLocation: z.string().optional(),
    blocks: z.array(
      z.discriminatedUnion("type", [
        z.object({ type: z.literal("trustStrip"), items: z.array(z.string()) }),
        z.object({
          type: z.literal("comparisonCards"),
          eyebrow: z.string(),
          title: z.string(),
          cards: z.array(z.object({ label: z.string(), title: z.string(), body: z.string(), highlight: z.boolean().default(false) })),
        }),
        z.object({
          type: z.literal("comparisonTable"),
          eyebrow: z.string(),
          title: z.string(),
          columns: z.array(z.string()),
          rows: z.array(z.object({ label: z.string(), values: z.array(z.string()) })),
          footnote: z.string().optional(),
        }),
        z.object({
          type: z.literal("amiContinuity"),
          eyebrow: z.string(),
          title: z.string(),
          steps: z.array(z.object({ title: z.string(), body: z.string() })),
        }),
        z.object({
          type: z.literal("relocatorsPanel"),
          eyebrow: z.string(),
          title: z.string(),
          body: z.string(),
          benefits: z.array(z.string()),
          cta: cta,
        }),
        z.object({
          type: z.literal("timeline"),
          eyebrow: z.string(),
          title: z.string(),
          steps: z.array(z.object({ label: z.string(), period: z.string(), final: z.boolean().default(false) })),
        }),
        z.object({
          type: z.literal("spaceShowcase"),
          eyebrow: z.string(),
          title: z.string(),
          body: z.string(),
          imageSlots: z.array(z.union([z.string().startsWith("["), imagePath])),
          disclosure: z.string(),
        }),
        z.object({
          type: z.literal("founderCard"),
          eyebrow: z.string(),
          quote: z.string(),
          attribution: z.string(),
          photo: imagePath.optional(),
        }),
        z.object({
          type: z.literal("photoStrip"),
          photos: z.array(imagePath).min(2).max(6),
        }),
        teamPhotosBlock,
        z.object({
          type: z.literal("tuitionFraming"),
        }),
        z.object({
          type: z.literal("calendlyBooking"),
          eyebrow: z.string(),
          title: z.string(),
          subtitle: z.string().optional(),
          fallbackTitle: z.string().optional(),
          fallbackBody: z.string().optional(),
        }),
        z.object({
          type: z.literal("tourForm"),
          eyebrow: z.string(),
          title: z.string(),
          subtitle: z.string(),
          extraFields: z.array(z.enum(["relocating", "currentMontessori", "program"])).default([]),
          submitLabel: z.string().default("Send request"),
        }),
        z.object({
          type: z.literal("faqAccordion"),
          eyebrow: z.string(),
          title: z.string(),
          questions: z.array(z.object({ q: z.string(), a: z.string() })),
        }),
        z.object({
          type: z.literal("testimonials"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          quotes: z.array(z.object({
            quote: z.string(),
            attribution: z.string(),
          })).min(1).max(6),
        }),
        z.object({
          type: z.literal("googleReviews"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          limit: z.number().int().min(1).max(6).optional(),
          minRating: z.number().min(1).max(5).optional(),
          fallbackQuotes: z.array(z.object({
            quote: z.string(),
            attribution: z.string(),
          })).optional(),
        }),
      ]),
    ),
  }),
});

const pages = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/pages",
    generateId: ({ entry, data }) =>
      typeof data.slug === "string" && data.slug
        ? data.slug
        : entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string().optional(),
    hero: z
      .object({
        eyebrow: z.string().optional(),
        headline: z.string(),
        headlineHighlight: z.string().optional(),
        subhead: z.string().optional(),
        photo: imagePath.optional(),
        photoAlt: z.string().optional(),
        ctas: z.array(cta).max(2).optional(),
      })
      .optional(),
    blocks: z.array(
      z.discriminatedUnion("type", [
        z.object({
          type: z.literal("valuePillars"),
          eyebrow: z.string().optional(),
          pillars: z.array(z.object({ label: z.string(), body: z.string() })).min(2).max(6),
        }),
        z.object({
          type: z.literal("programSplit"),
          eyebrow: z.string(),
          title: z.string(),
          programs: z.array(
            z.object({
              eyebrow: z.string(),
              title: z.string(),
              ages: z.string(),
              body: z.string(),
              photo: imagePath,
              photoAlt: z.string(),
              cta: cta,
              badge: z.string().optional(),
              dark: z.boolean().default(false),
            }),
          ).length(2),
        }),
        z.object({
          type: z.literal("quote"),
          quote: z.string(),
          attribution: z.string(),
        }),
        z.object({
          type: z.literal("founderApproach"),
          eyebrow: z.string(),
          title: z.string(),
          paragraphs: z.array(z.string()).min(1).max(4),
          photo: imagePath.optional(),
          photoAlt: z.string().optional(),
          cta: cta.optional(),
        }),
        z.object({
          type: z.literal("photoStrip"),
          photos: z.array(imagePath).min(2).max(6),
        }),
        teamPhotosBlock,
        staffBiosBlock,
        z.object({
          type: z.literal("videoTour"),
          eyebrow: z.string().optional(),
          title: z.string(),
          body: z.string().optional(),
          videos: z.array(z.object({
            src: z.string(),
            poster: z.string(),
            label: z.string(),
            alt: z.string().optional(),
          })).min(1).max(2),
          cta: cta.optional(),
        }),
        z.object({
          type: z.literal("enrollCTA"),
          eyebrow: z.string(),
          title: z.string(),
          body: z.string().optional(),
          primary: cta,
          secondary: cta.optional(),
          previewImage: z.string().optional(),
          previewAlt: z.string().optional(),
          previewLabel: z.string().optional(),
          previewCaption: z.string().optional(),
        }),
        z.object({
          type: z.literal("dailyRhythm"),
          eyebrow: z.string(),
          title: z.string(),
          steps: z.array(z.object({ time: z.string(), label: z.string(), body: z.string() })),
        }),
        z.object({
          type: z.literal("materialsGrid"),
          eyebrow: z.string(),
          title: z.string(),
          categories: z.array(z.object({ name: z.string(), examples: z.array(z.string()) })),
        }),
        z.object({
          type: z.literal("threeYearCycle"),
          eyebrow: z.string(),
          title: z.string(),
          intro: z.string(),
          years: z.array(z.object({ age: z.string(), label: z.string(), body: z.string() })).length(3),
        }),
        z.object({
          type: z.literal("processTimeline"),
          eyebrow: z.string(),
          title: z.string(),
          steps: z.array(z.object({ label: z.string(), body: z.string() })),
        }),
        z.object({
          type: z.literal("contactCard"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
        }),
        z.object({
          type: z.literal("contactForm"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          subtitle: z.string().optional(),
        }),
        z.object({
          type: z.literal("careerForm"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          subtitle: z.string().optional(),
        }),
        z.object({
          type: z.literal("openings"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          intro: z.string().optional(),
          fallbackTitle: z.string().optional(),
          fallbackBody: z.string().optional(),
          positions: z.array(z.object({
            title: z.string(),
            type: z.string(),
            startDate: z.string().optional(),
            immediate: z.boolean().optional(),
            summary: z.string(),
            qualifications: z.array(
              z.union([
                z.string(),
                z.object({ label: z.string(), href: z.string().url().optional() }),
              ]),
            ).default([]),
          })).default([]),
        }),
        z.object({
          type: z.literal("openHouseList"),
          eyebrow: z.string(),
          title: z.string(),
          intro: z.string().optional(),
          sessions: z.array(z.object({ date: z.string(), time: z.string(), location: z.string(), spotsLeft: z.number().optional() })),
          emptyMessage: z.string().optional(),
        }),
        z.object({
          type: z.literal("faqAccordion"),
          eyebrow: z.string(),
          title: z.string(),
          categories: z.array(z.object({ category: z.string(), questions: z.array(z.object({ q: z.string(), a: z.string() })) })),
        }),
        z.object({
          type: z.literal("tuitionFraming"),
        }),
        z.object({
          type: z.literal("richBody"),  // for paragraphs of free text
          body: z.string(),
        }),
        z.object({
          type: z.literal("bookingEmbed"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          intro: z.string().optional(),
          fallbackTitle: z.string().optional(),
          fallbackBody: z.string().optional(),
        }),
        z.object({
          type: z.literal("testimonials"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          quotes: z.array(z.object({
            quote: z.string(),
            attribution: z.string(),
          })).min(1).max(6),
        }),
        z.object({
          type: z.literal("googleReviews"),
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          limit: z.number().int().min(1).max(6).optional(),
          minRating: z.number().min(1).max(5).optional(),
          fallbackQuotes: z.array(z.object({
            quote: z.string(),
            attribution: z.string(),
          })).optional(),
        }),
      ]),
    ),
  }),
});

export const collections = { settings, landing, pages };
