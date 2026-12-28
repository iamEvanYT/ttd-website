import { HomeBanner } from "@/components/custom/home-banner";
import { FeaturedPostCard, PostRow } from "@/components/blog/post-card";
import { getPosts, summarizePost } from "@/lib/blog";
import { SiDiscord } from "@icons-pack/react-simple-icons";
import { ArrowRight, Gamepad2, Handshake, Shield, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const matchSteps = [
  {
    title: "Place your units",
    description: "Put down cameramen and other units to defend the tower against toilets.",
    image: "/blog/images/2024/09/GadgetCrateUpdate.webp",
  },
  {
    title: "Beat the waves",
    description: "Beat waves of toilets to win, or see how far you get in endless mode.",
    image: "/blog/images/2025/06/SteampunkUpdate.webp",
  },
  {
    title: "Summon stronger ones",
    description: "Winning earns you coins. Spend them on summons to get more powerful units.",
    image: "/blog/images/2025/07/FuturisticUpdate-v2.webp",
  },
];

const multiplayerFeatures = [
  { title: "Trading", description: "Trade to get unobtainable units from other players!", Icon: Handshake },
  { title: "Clans", description: "Create or join a clan and climb up the Clan Leaderboard with friends!", Icon: Shield },
  { title: "Leaderboards", description: "Compete with other players and climb the global leaderboards.", Icon: Trophy },
  { title: "Limited Time Modes", description: "Play on Limited Time Modes with friends for a more unique experience!", Icon: Gamepad2 },
];

function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string,
  title: string,
  action?: React.ReactNode,
}) {
  return (
    <div className="mb-8 md:mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}

function LatestUpdates() {
  const [latest, ...recent] = getPosts().slice(0, 5).map(summarizePost);
  if (!latest) return null;

  return (
    <section id="latest-blog-post" className="container mx-auto px-4 md:px-6">
      <SectionHeading
        eyebrow="Dev Blog"
        title="Latest updates"
        action={(
          <Link href="/blog" className="group inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
            All posts
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      />
      <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        <FeaturedPostCard post={latest} sizes="(min-width: 1024px) 60vw, 100vw" className="h-full min-h-[24rem]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {recent.map((post) => <PostRow key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}

function HowToPlay() {
  return (
    <section id="features" className="container mx-auto px-4 md:px-6">
      <SectionHeading eyebrow="How to play" title="How a match works" />
      <ol className="grid gap-4 md:grid-cols-3">
        {matchSteps.map((step, index) => (
          <li key={step.title} className="overflow-hidden rounded-2xl border bg-card">
            <div className="relative aspect-video bg-muted">
              <Image src={step.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="flex gap-4 p-5 md:p-6">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 font-bold text-primary ring-1 ring-primary/20">
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Multiplayer() {
  return (
    <section className="container mx-auto grid items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-muted">
        <Image src="/blog/images/2024/10/render76.webp" alt="A green and a red titan standing side by side" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div>
        <SectionHeading eyebrow="Multiplayer" title="Better with friends" />
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {multiplayerFeatures.map(({ title, description, Icon }) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-bold tracking-tight">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section className="container mx-auto px-4 md:px-6">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#5865F2] px-6 py-12 md:px-12 md:py-16 text-white">
        <SiDiscord className="absolute -right-10 -bottom-12 -z-10 size-64 text-white/10 rotate-12" />
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Join the community</h2>
          <p className="mt-3 text-white/80 md:text-lg">
            Get update news first, find trading partners, and hang out with other Toilet Defenders on Discord.
          </p>
          <Link
            href="/discord"
            target="_blank"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#5865F2] transition-transform hover:-translate-y-0.5"
          >
            <SiDiscord size={18} />
            Join our Discord
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-20 pb-20 md:gap-28 md:pb-28">
      <HomeBanner />
      <LatestUpdates />
      <HowToPlay />
      <Multiplayer />
      <CommunitySection />
    </main>
  );
}
