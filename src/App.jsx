import React, { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Search, CheckCircle2, Mail, Phone, MapPin,
  Brain, HeartPulse, Server, Target, PenTool,
  BarChart3, Layers, FileCheck2, ChevronDown, ExternalLink,
  Sparkles, Copy, Check, Send
} from "lucide-react";

/* lucide-react removed brand/logo icons (trademark reasons) — small inline
   replacements for GitHub and LinkedIn so the imports don't break the build. */
function Github(props) {
  const { size = 16, className = "", ...rest } = props;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...rest}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.79-.25.79-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.9-.38 2.88-.39.98.01 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.21.66.79.55A10.53 10.53 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" />
    </svg>
  );
}

function Linkedin(props) {
  const { size = 16, className = "", ...rest } = props;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...rest}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   TOKENS
   bg-deep    #0B1220   page background
   bg-panel   #111B2E   raised panel
   bg-card    #16223A   card surface
   teal       #0D9488   primary accent
   emerald    #10B981   secondary accent
   text hi    #E7ECF4
   text mid   #97A6C2
   line       rgba(148,163,184,0.14)
----------------------------------------------------------------*/

const NICHES = [
  {
    id: "ai",
    label: "AI & ML",
    icon: Brain,
    color: "#0D9488",
    blurb:
      "Generative AI, retrieval-augmented systems, LLM benchmarking, and developer-facing product guides.",
    tags: ["RAG pipelines", "LLM evaluation", "Developer docs", "AI tooling"],
  },
  {
    id: "health",
    label: "Healthcare & HealthTech",
    icon: HeartPulse,
    color: "#10B981",
    blurb:
      "Digital health platforms, clinical AI integration, and patient-engagement content held to a HIPAA-conscious standard.",
    tags: ["Telehealth", "Clinical AI", "Patient UX", "Compliance-aware copy"],
  },
  {
    id: "tech",
    label: "Enterprise Tech & Software",
    icon: Server,
    color: "#0EA5E9",
    blurb:
      "Python, SQL, DevOps pipelines, cloud architecture, and API documentation written for engineers, not around them.",
    tags: ["API docs", "Data pipelines", "Cloud architecture", "SQL performance"],
  },
];

const ARTICLES = [
  {
    id: "rag",
    niche: "ai",
    nicheLabel: "AI & ML",
    color: "#0D9488",
    // Paste the live URL for this article here (Medium, your blog, Google Doc, etc.)
    // Leave as "" to hide the "Read full article" link.
    link: "",
    title:
      "Retrieval-Augmented Generation (RAG) vs. Fine-Tuning: Which Architecture Fits Your Enterprise AI?",
    keyword: "RAG vs fine-tuning enterprise AI",
    volume: "1.2K/mo",
    intent: "Commercial investigation",
    meta:
      "A technical comparison of RAG and fine-tuning for enterprise LLM deployments — covering cost, latency, data freshness, and when to combine both.",
    excerpt: [
      "Most enterprise AI teams reach the same fork in the road: the base model knows language, but not their business. The instinct is to fine-tune, since that's the term everyone's heard. In practice, fine-tuning bakes knowledge into model weights at training time, which means every product update, pricing change, or policy revision requires a retraining cycle. For a support desk answering questions about a catalog that changes weekly, that's not an architecture — it's a maintenance job.",
      "Retrieval-augmented generation takes the opposite bet. Instead of teaching the model new facts, it hands the model the right facts at query time, pulled from a vector store that's updated the moment your source documents change. The trade-off is architectural complexity: you're now responsible for chunking strategy, embedding quality, and retrieval latency, not just a training job. But for most knowledge-heavy applications, that complexity buys something fine-tuning can't — an audit trail. You can point to the exact document a RAG system used to generate an answer; a fine-tuned model's reasoning is locked inside its weights.",
      "The honest answer for most enterprise teams isn't RAG or fine-tuning — it's RAG for knowledge, with a lightly fine-tuned model for tone, format, and domain vocabulary sitting on top. This piece breaks down the decision by three variables that actually predict cost and outcome: how often your underlying data changes, how much labeled training data you have on hand, and how strict your compliance team is about explainability.",
    ],
    takeaways: [
      "Fine-tuning suits static, deeply specialized knowledge; RAG suits knowledge that changes often.",
      "RAG gives you a citable source for every answer — a compliance advantage fine-tuning can't match.",
      "Most production systems that scale end up hybrid, not either/or.",
      "Retrieval quality, not model size, is the most common failure point in enterprise RAG deployments.",
    ],
  },
  {
    id: "diagnostics",
    niche: "health",
    nicheLabel: "Healthcare & HealthTech",
    color: "#10B981",
    link: "https://docs.google.com/document/d/1sxKorqyMvLEJxooIvbGBXtAx35dfa1HmZAKXf7d6tRA/edit?tab=t.0#heading=h.8cc0h5xusenf",
    title:
      "How AI Is Transforming Predictive Diagnostics in Modern Telehealth Platforms",
    keyword: "AI predictive diagnostics telehealth",
    volume: "880/mo",
    intent: "Informational",
    meta:
      "How predictive AI models are reshaping early diagnosis inside telehealth platforms, and what health-tech teams need in place before deploying one.",
    excerpt: [
      "A telehealth visit has always had one structural disadvantage over an in-person one: the clinician is working from what the patient reports, not what a physical exam would reveal. Predictive diagnostic models are starting to close that gap — not by replacing clinical judgment, but by flagging patterns in vitals, intake responses, and historical records that a time-pressed clinician might not connect in a fifteen-minute call.",
      "The platforms doing this well share a common trait: the model's output is framed as a risk signal, not a diagnosis. A dermatology triage tool that scores a submitted photo for melanoma risk isn't telling the patient what they have — it's telling the care team who to prioritize. That distinction matters clinically and legally, and it's the detail that separates a defensible telehealth AI feature from a liability.",
      "This piece walks through where predictive diagnostics are already delivering measurable value — cardiac risk scoring from wearable data, sepsis early-warning systems, and dermatological triage — and the data-governance groundwork a HealthTech team needs before any of it reaches a patient: consent language, model validation against diverse patient cohorts, and a clear escalation path when the model is uncertain.",
    ],
    takeaways: [
      "Predictive models work best as triage signals, not standalone diagnoses.",
      "Cardiac, sepsis, and dermatological triage are the three areas with the strongest current evidence base.",
      "Cohort diversity in training data is the single biggest determinant of real-world model fairness.",
      "Clear escalation paths for low-confidence predictions are a regulatory and trust requirement, not an afterthought.",
    ],
  },
  {
    id: "sql",
    niche: "tech",
    nicheLabel: "Enterprise Tech & Software",
    color: "#0EA5E9",
    link: "",
    title:
      "Optimizing SQL Queries for Large-Scale Data Pipelines: A Developer's Guide",
    keyword: "optimize SQL queries data pipelines",
    volume: "2.4K/mo",
    intent: "Informational / how-to",
    meta:
      "A practical guide to optimizing SQL for high-volume data pipelines, covering indexing strategy, query planning, and common anti-patterns that stall at scale.",
    excerpt: [
      "A query that returns in 40 milliseconds against a 10,000-row staging table can take 40 seconds against the same schema at 200 million rows. The gap isn't bad luck — it's almost always a handful of repeatable mistakes: missing composite indexes, SELECT * dragging unused columns through every join, or a WHERE clause that silently disables an index by wrapping a column in a function.",
      "The fix starts with reading the query planner's output rather than guessing. An EXPLAIN ANALYZE that shows a sequential scan on a filtered join is telling you exactly where to add an index — but indexing everything isn't the answer either, since every index you add slows down writes on that table. The right mental model is that indexes are a bet on your read pattern, and pipelines with heavy write throughput need a different bet than read-heavy reporting tables.",
      "Beyond indexing, this guide covers the pipeline-specific issues that don't show up in a single-query benchmark: partitioning large fact tables by date to keep scans bounded, batching upserts instead of row-by-row writes, and why a query that's fast in isolation can still stall a pipeline if it's competing for locks with a concurrent load job.",
    ],
    takeaways: [
      "Read the query planner before adding indexes — guessing wastes both effort and write performance.",
      "SELECT * is one of the most common silent performance regressions in production pipelines.",
      "Date-based partitioning keeps scan costs bounded as fact tables grow.",
      "Batch writes, not row-by-row upserts, when loading at pipeline scale.",
    ],
  },
  {
    id: "zomato-reels",
    niche: "tech",
    nicheLabel: "Enterprise Tech & Software",
    color: "#0EA5E9",
    link: "https://flossy-search-f1a.notion.site/Zomato-based-reel-application-3802f0d5f23180adbdd8e31b47869b3b",
    title:
      "How I Built a Scalable Reels-Based Food Discovery Backend Using Node.js, Express.js, MongoDB, and ImageKit",
    keyword: "reels based food discovery backend nodejs",
    volume: "—",
    intent: "Technical case study",
    meta:
      "A backend engineering breakdown of building a Zomato-style, reels-based food discovery feed with Node.js, Express.js, MongoDB, and ImageKit for media delivery.",
    excerpt: [
      "Short-form video discovery feeds look simple from the outside, but the backend behind them has to handle high-frequency media uploads, fast feed retrieval, and a data model that can scale as content and users grow.",
      "This piece walks through the architecture behind a Zomato-style reels feature — from the Express.js API layer and MongoDB schema design to how ImageKit was used to handle media storage, transformation, and delivery without bottlenecking the app.",
      "It covers the real trade-offs made along the way: how the feed was structured for fast reads, how media processing was kept off the critical request path, and what changed once real usage patterns started to matter more than the initial design.",
    ],
    takeaways: [
      "Feed-style features need a data model optimized for read speed, not just storage correctness.",
      "Offloading media transformation to a dedicated service (ImageKit) keeps the core API fast.",
      "MongoDB's document model fits content-feed data better than a rigid relational schema.",
      "Designing for scale means separating what happens on upload from what happens on read.",
    ],
  },
  {
    id: "genai-news",
    niche: "ai",
    nicheLabel: "AI & ML",
    color: "#0D9488",
    link: "https://flossy-search-f1a.notion.site/Building-a-Gen-AI-News-Aggregator-with-Flask-Hugging-Face-BART-and-Python-NLP-3802f0d5f23180ff9013ffc198046e44",
    title:
      "Building a Gen AI News Aggregator with Flask, Hugging Face BART, and Python NLP",
    keyword: "gen ai news aggregator hugging face bart",
    volume: "—",
    intent: "Technical case study",
    meta:
      "A walkthrough of building a generative AI news aggregator using Flask, Hugging Face's BART model for summarization, and Python NLP techniques for content processing.",
    excerpt: [
      "Aggregating news is easy. Aggregating news that's actually readable, deduplicated, and summarized well is a different problem — one that sits right at the intersection of NLP and product design.",
      "This piece covers how a Flask-based news aggregator was built around Hugging Face's BART model for abstractive summarization, including how raw articles were cleaned, chunked, and fed through the summarization pipeline without losing key context.",
      "It also digs into the practical NLP problems that show up once you're processing real news at volume: deduplicating near-identical stories, handling inconsistent source formatting, and keeping summarization latency reasonable for a live-facing product.",
    ],
    takeaways: [
      "Abstractive summarization (BART) produces more readable output than extractive methods, at the cost of more compute.",
      "Preprocessing and chunking strategy matters as much as the model choice for summarization quality.",
      "Deduplication across sources is one of the harder, less-discussed problems in news aggregation.",
      "Flask is a practical choice for wrapping an NLP pipeline behind a lightweight API.",
    ],
  },
  {
    id: "doc-search-pipeline",
    niche: "ai",
    nicheLabel: "AI & ML",
    color: "#0D9488",
    link: "https://flossy-search-f1a.notion.site/AI-Powered-Document-Search-Pipeline-Why-Traditional-Search-Is-No-Longer-Enough-3802f0d5f23180a9a535caf498c0afc5",
    title:
      "AI-Powered Document Search Pipeline: Why Traditional Search Is No Longer Enough",
    keyword: "ai powered document search pipeline",
    volume: "—",
    intent: "Informational / technical",
    meta:
      "Why keyword-based document search breaks down at scale, and how an AI-powered search pipeline using embeddings and semantic retrieval solves what traditional search can't.",
    excerpt: [
      "Keyword search has a ceiling: it can only match what's literally written on the page. The moment a user's query and a document's phrasing diverge — different words, different structure, same meaning — traditional search starts failing silently.",
      "This piece breaks down why semantic, embedding-based search closes that gap, and walks through the architecture of a document search pipeline built to understand meaning instead of just matching tokens.",
      "It covers the practical pipeline stages: chunking documents for retrieval, generating embeddings, indexing for fast similarity search, and where a traditional keyword layer still earns its place alongside a semantic one.",
    ],
    takeaways: [
      "Keyword search fails silently — it doesn't error, it just returns wrong or incomplete results.",
      "Embedding-based retrieval matches on meaning, not exact wording.",
      "Chunking strategy directly affects retrieval quality, often more than model choice does.",
      "Hybrid search (keyword + semantic) frequently outperforms either approach alone.",
    ],
  },
];

const WORKFLOW = [
  {
    phase: "Phase 1",
    title: "Keyword and intent research",
    desc:
      "Mapping what the target reader is actually searching, and whether they want to learn, compare, or buy — before a single word is drafted.",
    icon: Search,
  },
  {
    phase: "Phase 2",
    title: "Technical outline and context mapping",
    desc:
      "Structuring the piece around what's technically accurate first, so SEO structure never overrides correctness.",
    icon: Layers,
  },
  {
    phase: "Phase 3",
    title: "Human-centric draft creation",
    desc:
      "Writing for the person reading at 11pm trying to solve a real problem — not for a crawler.",
    icon: PenTool,
  },
  {
    phase: "Phase 4",
    title: "On-page SEO and metadata polish",
    desc:
      "Titles, meta descriptions, headers, and internal linking tightened for the query it needs to rank for.",
    icon: FileCheck2,
  },
];

const TOOLS = ["Ahrefs", "SEMrush", "SurferSEO", "Python", "Git", "Markdown", "Yoast"];

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "niches", label: "Niches" },
  { id: "samples", label: "Sample Articles" },
  { id: "workflow", label: "SEO Workflow" },
  { id: "contact", label: "Contact" },
];

const QUERIES = [
  "rag vs fine-tuning for enterprise ai",
  "hipaa-conscious healthcare copywriter",
  "seo content writer for ai startups",
  "optimizing sql for data pipelines",
];

function useTypedQuery() {
  const [text, setText] = useState("");
  const [qIndex, setQIndex] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting

  useEffect(() => {
    const current = QUERIES[qIndex];
    let timeout;
    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 38);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1400);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 500);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 20);
      } else {
        setQIndex((i) => (i + 1) % QUERIES.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [text, phase, qIndex]);

  return text;
}

function StatCounter({ value, label }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold text-[#E7ECF4]">
        {value}
      </span>
      <span className="text-xs md:text-sm text-[#7C8CAC] tracking-wide">{label}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-[#0D9488]" />
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#2DD4BF]">
        {children}
      </span>
    </div>
  );
}

function NicheCard({ niche }) {
  const Icon = niche.icon;
  return (
    <div className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.05]">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
        style={{ backgroundColor: `${niche.color}1F`, color: niche.color }}
      >
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <h3 className="font-[Space_Grotesk] text-lg font-semibold text-[#E7ECF4] mb-2">
        {niche.label}
      </h3>
      <p className="text-sm leading-relaxed text-[#8B9AB8] mb-5">{niche.blurb}</p>
      <div className="flex flex-wrap gap-2">
        {niche.tags.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/[0.08] text-[#7C8CAC]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ArticleCard({ article, onOpen }) {
  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] flex flex-col">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <span
            className="font-mono text-[11px] px-2.5 py-1 rounded-md"
            style={{ backgroundColor: `${article.color}1F`, color: article.color }}
          >
            {article.nicheLabel}
          </span>
          <span className="font-mono text-[11px] text-[#5C6B89]">{article.intent}</span>
        </div>

        <h3 className="font-[Space_Grotesk] text-base md:text-lg font-semibold text-[#E7ECF4] leading-snug mb-4">
          {article.title}
        </h3>

        <div className="rounded-lg border border-white/[0.07] bg-[#0B1220]/70 p-3.5 mb-4 font-mono text-[11px] space-y-1.5">
          <div className="flex justify-between gap-2">
            <span className="text-[#5C6B89]">target_keyword</span>
            <span className="text-[#97A6C2] text-right">{article.keyword}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#5C6B89]">search_volume</span>
            <span style={{ color: article.color }}>{article.volume}</span>
          </div>
        </div>

        <p className="text-sm text-[#8B9AB8] leading-relaxed mb-6 line-clamp-3">
          {article.excerpt[0]}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3">
          <button
            onClick={() => onOpen(article)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E7ECF4] group/btn"
          >
            Read sample excerpt
            <ArrowRight
              size={15}
              className="transition-transform group-hover/btn:translate-x-1"
              style={{ color: article.color }}
            />
          </button>

          {article.link && (
            <a
              href={article.link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-white/[0.12] text-[#97A6C2] hover:text-[#E7ECF4] hover:border-white/[0.24] transition-colors shrink-0"
            >
              Live link <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ArticleModal({ article, onClose }) {
  const [copied, setCopied] = useState(false);
  if (!article) return null;

  const copyMeta = () => {
    navigator.clipboard?.writeText(article.meta).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 md:p-8 bg-[#050810]/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl my-8 rounded-2xl border border-white/[0.1] bg-[#111B2E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#7C8CAC] hover:text-[#E7ECF4] transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-7 md:p-9">
          <span
            className="font-mono text-[11px] px-2.5 py-1 rounded-md"
            style={{ backgroundColor: `${article.color}1F`, color: article.color }}
          >
            {article.nicheLabel}
          </span>

          <h2 className="font-[Space_Grotesk] text-xl md:text-2xl font-semibold text-[#E7ECF4] leading-snug mt-4 mb-5">
            {article.title}
          </h2>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B1220] p-4 mb-6 font-mono text-[12px] space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[#5C6B89] shrink-0">target_keyword</span>
              <span className="text-[#97A6C2] text-right">{article.keyword}</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-[#5C6B89] shrink-0">search_volume</span>
              <span style={{ color: article.color }}>{article.volume}</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-[#5C6B89] shrink-0">search_intent</span>
              <span className="text-[#97A6C2] text-right">{article.intent}</span>
            </div>
            <div className="pt-2.5 border-t border-white/[0.06] flex items-start justify-between gap-4">
              <span className="text-[#5C6B89] shrink-0">meta_description</span>
              <button
                onClick={copyMeta}
                className="flex items-center gap-1.5 text-[#97A6C2] text-right hover:text-[#E7ECF4] transition-colors text-left"
              >
                {copied ? <Check size={12} /> : <Copy size={12} className="shrink-0 mt-0.5" />}
                <span>{article.meta}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {article.excerpt.map((p, i) => (
              <p key={i} className="text-[14px] leading-relaxed text-[#AEBAD4]">
                {p}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-white/[0.08] p-5 mb-6">
            <h4 className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#5C6B89] mb-3">
              Key takeaways
            </h4>
            <ul className="space-y-2.5">
              {article.takeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#AEBAD4]">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 mt-0.5"
                    style={{ color: article.color }}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {article.link && (
            <a
              href={article.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-lg bg-gradient-to-r from-[#0D9488] to-[#10B981] text-[#04211C] hover:opacity-90 transition-opacity"
            >
              Read full article <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState(null);
  const [nicheFilter, setNicheFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", niche: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);
  const typed = useTypedQuery();

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredArticles =
    nicheFilter === "all" ? ARTICLES : ARTICLES.filter((a) => a.niche === nicheFilter);

  const submitForm = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", niche: "", budget: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E7ECF4] font-[Inter] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-\\[Inter\\] { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .font-\\[Space_Grotesk\\] { font-family: 'Space Grotesk', ui-sans-serif, system-ui, sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        html { scroll-behavior: smooth; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
        }
      `}</style>

      {/* ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-[#0D9488]/[0.08] blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full bg-[#10B981]/[0.06] blur-3xl" />
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0B1220]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0D9488] to-[#10B981] flex items-center justify-center font-[Space_Grotesk] text-sm font-bold text-[#04211C]">
              AS
            </div>
            <span className="font-[Space_Grotesk] text-sm font-semibold tracking-tight hidden sm:block">
              Aryan Shukla
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm text-[#97A6C2] hover:text-[#E7ECF4] transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollTo("contact")}
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg bg-gradient-to-r from-[#0D9488] to-[#10B981] text-[#04211C] hover:opacity-90 transition-opacity"
          >
            Hire Me
          </button>

          <button
            className="md:hidden text-[#E7ECF4]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/[0.06] px-5 py-4 flex flex-col gap-4 bg-[#0B1220]">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm text-[#97A6C2] text-left"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="text-sm font-medium px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#0D9488] to-[#10B981] text-[#04211C] text-center"
            >
              Hire Me
            </button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="relative max-w-6xl mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03]">
              <Sparkles size={13} className="text-[#2DD4BF]" />
              <span className="font-mono text-[11px] text-[#97A6C2]">
                Technical SEO Content Writer &mdash; AI, HealthTech &amp; Enterprise Tech
              </span>
            </div>

            <h1 className="font-[Space_Grotesk] text-[2.1rem] leading-[1.1] sm:text-5xl md:text-[3.4rem] font-semibold tracking-tight mb-6">
              Engineered for readers.
              <br />
              <span className="bg-gradient-to-r from-[#2DD4BF] to-[#34D399] bg-clip-text text-transparent">
                Optimized for search.
              </span>
            </h1>

            <p className="text-base md:text-lg text-[#97A6C2] leading-relaxed max-w-xl mb-9">
              I write high-ranking, technically rigorous content for AI, healthcare, and SaaS
              companies &mdash; combining a computer science background with proven SEO strategy.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <button
                onClick={() => scrollTo("samples")}
                className="inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-lg bg-gradient-to-r from-[#0D9488] to-[#10B981] text-[#04211C] hover:opacity-90 transition-opacity"
              >
                View sample articles <ArrowRight size={16} />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-lg border border-white/[0.12] hover:bg-white/[0.04] transition-colors"
              >
                Get in touch
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-md">
              <StatCounter value="3+" label="Core niches" />
              <StatCounter value="100%" label="Technical accuracy" />
              <StatCounter value="RAG" label="&amp; LLM fluent" />
            </div>
          </div>

          {/* SERP signature mock */}
          <div className="relative">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111B2E]/80 backdrop-blur-sm p-5 md:p-6 shadow-2xl">
              <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B1220] px-3.5 py-2.5 mb-5">
                <Search size={14} className="text-[#5C6B89] shrink-0" />
                <span className="font-mono text-[13px] text-[#AEBAD4] truncate">
                  {typed}
                  <span className="inline-block w-[1px] h-3.5 bg-[#2DD4BF] ml-0.5 align-middle animate-pulse" />
                </span>
              </div>

              <div className="space-y-4">
                <div className="pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#0D9488] to-[#10B981] flex items-center justify-center font-[Space_Grotesk] text-[8px] font-bold text-[#04211C]">
                      AS
                    </div>
                    <span className="text-[12px] text-[#7C8CAC] font-mono">
                      aryanshukla.dev &rsaquo; portfolio
                    </span>
                  </div>
                  <p className="text-[15px] text-[#5EEAD4] leading-snug mb-1">
                    Aryan Shukla &mdash; Technical SEO Content Writer
                  </p>
                  <p className="text-[13px] text-[#8B9AB8] leading-relaxed">
                    CS-trained writer turning RAG pipelines, clinical AI, and enterprise
                    architecture into content that ranks &mdash; without the hallucinated fluff.
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#5C6B89]">
                  <span>rank_position: 1</span>
                  <span className="text-[#2DD4BF]">technically_verified: true</span>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full rounded-2xl border border-white/[0.06]" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 border-t border-white/[0.06]">
        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16">
          <div>
            <SectionLabel>About</SectionLabel>
            <h2 className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold leading-tight mb-4">
              A writer who reads the documentation before writing the article.
            </h2>
            <p className="text-sm text-[#97A6C2] leading-relaxed">
              Based in Lucknow, India &mdash; working with teams building AI products, health
              platforms, and developer tools.
            </p>
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed text-[#AEBAD4]">
            <p>
              Most content written about AI is produced by people who have never opened a
              terminal. I built RAG pipelines during a Generative AI internship, wiring Gemini
              and Groq APIs together before I ever wrote a line of marketing copy &mdash; and
              that ordering matters. A B.Tech in Computer Science means I can read a
              product's actual architecture and tell you, honestly, where the SEO-friendly
              explanation and the technically correct one start to diverge.
            </p>
            <p>
              That background is the difference between an article that repeats a vendor's
              landing-page claims and one that explains why a retrieval step actually reduces
              hallucination rate. It's the difference between a healthcare piece that
              name-drops "HIPAA-compliant" and one that understands what that claim is actually
              promising a reader.
            </p>
            <p>
              The output is still built for search &mdash; keyword-mapped, structured, and
              optimized for the query it's meant to answer. It just doesn't fall apart the
              moment a technical reader starts asking questions.
            </p>
          </div>
        </div>
      </section>

      {/* NICHES */}
      <section id="niches" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 border-t border-white/[0.06]">
        <SectionLabel>Niche expertise</SectionLabel>
        <h2 className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold leading-tight mb-10 max-w-lg">
          Three areas I write in fluently &mdash; not three keywords I picked for a bio.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {NICHES.map((n) => (
            <NicheCard key={n.id} niche={n} />
          ))}
        </div>
      </section>

      {/* SAMPLES */}
      <section id="samples" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 border-t border-white/[0.06]">
        <SectionLabel>Sample articles</SectionLabel>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <h2 className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold leading-tight max-w-lg">
            One sample per niche, shown with the metadata it was built around.
          </h2>

          <div className="flex flex-wrap gap-2">
            {[{ id: "all", label: "All" }, ...NICHES.map((n) => ({ id: n.id, label: n.label }))].map(
              (f) => (
                <button
                  key={f.id}
                  onClick={() => setNicheFilter(f.id)}
                  className={`text-xs font-medium px-3.5 py-2 rounded-lg border transition-colors ${
                    nicheFilter === f.id
                      ? "border-[#0D9488] bg-[#0D9488]/[0.12] text-[#2DD4BF]"
                      : "border-white/[0.08] text-[#7C8CAC] hover:text-[#E7ECF4]"
                  }`}
                >
                  {f.label}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {filteredArticles.map((a) => (
            <ArticleCard key={a.id} article={a} onOpen={setActiveArticle} />
          ))}
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 border-t border-white/[0.06]">
        <SectionLabel>SEO workflow</SectionLabel>
        <h2 className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold leading-tight mb-10 max-w-lg">
          The four phases every article goes through, in order.
        </h2>

        <div className="grid md:grid-cols-4 gap-4 mb-14">
          {WORKFLOW.map((w, i) => {
            const Icon = w.icon;
            return (
              <div key={w.phase} className="relative">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0D9488]/[0.14] text-[#2DD4BF] flex items-center justify-center">
                      <Icon size={18} strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-[11px] text-[#5C6B89]">{w.phase}</span>
                  </div>
                  <h3 className="font-[Space_Grotesk] text-[15px] font-semibold text-[#E7ECF4] mb-2.5 leading-snug">
                    {w.title}
                  </h3>
                  <p className="text-[13px] text-[#8B9AB8] leading-relaxed">{w.desc}</p>
                </div>
                {i < WORKFLOW.length - 1 && (
                  <ArrowRight
                    size={16}
                    className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 text-[#3A4666] z-10"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#5C6B89]">
            Toolkit
          </span>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-white/[0.08] text-[#97A6C2]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 border-t border-white/[0.06]">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="font-[Space_Grotesk] text-2xl md:text-3xl font-semibold leading-tight mb-10 max-w-lg">
          Have a piece that needs a writer who understands the product?
        </h2>

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-6">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-7 space-y-5 h-fit">
            <a href="mailto:aryan4shukla2003@gmail.com" className="flex items-center gap-3 text-sm text-[#AEBAD4] hover:text-[#E7ECF4] transition-colors">
              <Mail size={16} className="text-[#2DD4BF] shrink-0" />
              aryan4shukla2003@gmail.com
            </a>
            <a href="tel:+916388964596" className="flex items-center gap-3 text-sm text-[#AEBAD4] hover:text-[#E7ECF4] transition-colors">
              <Phone size={16} className="text-[#2DD4BF] shrink-0" />
              +91 6388964596
            </a>
            <div className="flex items-center gap-3 text-sm text-[#AEBAD4]">
              <MapPin size={16} className="text-[#2DD4BF] shrink-0" />
              Lucknow, Uttar Pradesh, India
            </div>
            <a
              href="https://linkedin.com/in/aryan-shukla-a71343292"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-[#AEBAD4] hover:text-[#E7ECF4] transition-colors"
            >
              <Linkedin size={16} className="text-[#2DD4BF] shrink-0" />
              linkedin.com/in/aryan-shukla-a71343292
              <ExternalLink size={12} className="ml-auto text-[#5C6B89]" />
            </a>
            <a
              href="https://github.com/ARYANSHUKLA5729"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-[#AEBAD4] hover:text-[#E7ECF4] transition-colors"
            >
              <Github size={16} className="text-[#2DD4BF] shrink-0" />
              github.com/ARYANSHUKLA5729
              <ExternalLink size={12} className="ml-auto text-[#5C6B89]" />
            </a>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-7">
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/[0.1] bg-[#0B1220] px-4 py-3 text-sm text-[#E7ECF4] placeholder:text-[#5C6B89] focus:outline-none focus:border-[#0D9488] transition-colors"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-white/[0.1] bg-[#0B1220] px-4 py-3 text-sm text-[#E7ECF4] placeholder:text-[#5C6B89] focus:outline-none focus:border-[#0D9488] transition-colors"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <select
                value={form.niche}
                onChange={(e) => setForm({ ...form, niche: e.target.value })}
                className="w-full rounded-lg border border-white/[0.1] bg-[#0B1220] px-4 py-3 text-sm text-[#E7ECF4] focus:outline-none focus:border-[#0D9488] transition-colors"
              >
                <option value="">Project niche</option>
                <option>AI &amp; ML</option>
                <option>Healthcare &amp; HealthTech</option>
                <option>Enterprise Tech &amp; Software</option>
                <option>Other</option>
              </select>
              <input
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="Project budget"
                className="w-full rounded-lg border border-white/[0.1] bg-[#0B1220] px-4 py-3 text-sm text-[#E7ECF4] placeholder:text-[#5C6B89] focus:outline-none focus:border-[#0D9488] transition-colors"
              />
            </div>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about the piece you need written."
              rows={4}
              className="w-full rounded-lg border border-white/[0.1] bg-[#0B1220] px-4 py-3 text-sm text-[#E7ECF4] placeholder:text-[#5C6B89] focus:outline-none focus:border-[#0D9488] transition-colors mb-5 resize-none"
            />
            <button
              onClick={submitForm}
              className="inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-lg bg-gradient-to-r from-[#0D9488] to-[#10B981] text-[#04211C] hover:opacity-90 transition-opacity"
            >
              {sent ? (
                <>
                  <Check size={16} /> Message ready to send
                </>
              ) : (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </button>
            {sent && (
              <p className="text-xs text-[#5C6B89] mt-3">
                This form is a UI demo &mdash; email me directly for a guaranteed response.
              </p>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#5C6B89]">
            &copy; {new Date().getFullYear()} Aryan Shukla. Technical SEO content, written by someone who reads the docs.
          </span>
          <div className="flex items-center gap-4">
            <a href="https://github.com/ARYANSHUKLA5729" target="_blank" rel="noreferrer" className="text-[#5C6B89] hover:text-[#E7ECF4] transition-colors">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com/in/aryan-shukla-a71343292" target="_blank" rel="noreferrer" className="text-[#5C6B89] hover:text-[#E7ECF4] transition-colors">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </footer>

      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </div>
  );
}