import { createElement } from "react"
import { ArrowRight, Download, Sparkles } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"
import { AnimatedBorderButton } from "../components/AnimatedBorderButton"
import { Button } from "@/components/Button"

const skills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Java",
    "Python",
    "JavaScript",
    "Git & GitHub",
    "HTML & CSS",
    "Tailwind CSS",
    "MySQL",
    "RESTful APIs",
    "Vercel",
    "Vibe Coding",
    "AI Tools",
]

const skillsRow1 = skills.filter((_, i) => i % 2 === 0)
const skillsRow2 = skills.filter((_, i) => i % 2 === 1)

const socialLinks = [
    {
        label: "GitHub",
        icon: FaGithub,
        href: "https://github.com/UtkarshPandey13tech",
    },
    {
        label: "LinkedIn",
        icon: FaLinkedin,
        href: "https://www.linkedin.com/in/utkarsh-pandey-865a04292",
    },
    {
        label: "LeetCode",
        icon: SiLeetcode,
        href: "https://leetcode.com/u/Batman_1307/",
    },
]

const SkillMarqueeRow = ({ items, reverse = false }) => (
    <div
        className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${
            reverse ? "animate-marquee-reverse" : ""
        }`}
    >
        {[...items, ...items].map((skill, idx) => (
            <div key={`${skill}-${idx}`} className="shrink-0 px-2">
                <span className="inline-flex items-center whitespace-nowrap rounded-full border border-border/70 bg-surface/80 px-5 py-2.5 text-sm font-medium text-foreground/80 transition-colors duration-300 hover:border-primary/40 hover:text-primary">
                    {skill}
                </span>
            </div>
        ))}
    </div>
)

export const Hero = () => {
    return (
        <section className="relative isolate overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-[120px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-48 left-0 h-[28rem] w-[28rem] rounded-full bg-highlight/5 blur-[110px]"
            />

            <div className="container relative z-10 mx-auto px-6 pb-20 pt-32 md:pb-24 md:pt-40">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
                    <div className="mx-auto w-full max-w-xl space-y-8">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary">
                                <Sparkles className="h-4 w-4" aria-hidden="true" />
                                B.Tech · Computer Science
                            </span>
                        </div>

                        <div className="space-y-5">
                            <h1 className="max-w-2xl animate-fade-in text-5xl font-bold leading-[1.02] tracking-tight animation-delay-100 sm:text-6xl lg:text-6xl xl:text-7xl">
                                Hi, I'm Utkarsh.
                                <span className="mt-2 block text-primary">
                                    I build useful digital experiences.
                                </span>
                            </h1>
                            <p className="max-w-xl animate-fade-in text-lg leading-relaxed text-muted-foreground animation-delay-200 md:text-xl">
                                A final-year computer science student who enjoys turning ideas into thoughtful, useful software. I'm growing as a full-stack developer and exploring AI/ML—one project and one problem at a time.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                            <Button href="/contact" size="lg">
                                Let’s talk <ArrowRight className="h-5 w-5" />
                            </Button>
                            <AnimatedBorderButton
                                href={`${import.meta.env.BASE_URL}Utkarsh_Pandey_Resume_J.pdf`}
                                download="Utkarsh_Resume.pdf"
                            >
                                <Download className="h-5 w-5" aria-hidden="true" />
                                Download resume
                            </AnimatedBorderButton>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 animate-fade-in animation-delay-400">
                            <span className="text-sm text-muted-foreground">Find me on</span>
                            <div className="flex items-center gap-2">
                                {socialLinks.map(({ label, icon, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Visit my ${label} profile`}
                                        className="rounded-full border border-border/70 bg-surface/70 p-3 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        {createElement(icon, { className: "h-5 w-5", "aria-hidden": true })}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-[25rem] animate-fade-in animation-delay-300">
                        <div
                            aria-hidden="true"
                            className="ambient-orb absolute -inset-5 rounded-[2rem] bg-linear-to-br from-primary/20 via-transparent to-highlight/10 blur-2xl"
                        />
                        <div className="hero-photo-frame relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface/70 p-2 shadow-2xl shadow-black/30">
                            <img
                                src={`${import.meta.env.BASE_URL}Image_utk.jpeg`}
                                alt="Utkarsh Pandey"
                                className="aspect-[4/5] w-full rounded-[1.3rem] object-cover object-center"
                            />
                            <div className="absolute inset-x-2 bottom-2 rounded-b-[1.3rem] bg-linear-to-t from-background/95 via-background/50 to-transparent px-6 pb-6 pt-16">
                                <p className="text-sm font-medium text-primary">Aspiring software engineer</p>
                                <p className="mt-1 text-2xl font-semibold tracking-tight text-white">
                                    Curious by nature.
                                    <br />
                                    Builder by choice.
                                </p>
                            </div>
                        </div>

                        <div className="glass-strong absolute -left-5 top-8 rounded-2xl px-4 py-3 shadow-xl sm:-left-10">
                            <div className="flex items-center gap-3">
                                <span className="relative flex h-3 w-3">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                                    <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">Open to opportunities</p>
                                    <p className="text-xs text-muted-foreground">Let’s build something</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-strong absolute -bottom-5 -right-3 rounded-2xl px-4 py-3 shadow-xl sm:-right-8">
                            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                                Currently exploring
                            </p>
                            <p className="mt-1 text-sm font-semibold text-primary">Full-stack · AI/ML</p>
                        </div>
                    </div>
                </div>

                <div className="mt-24 space-y-6 animate-fade-in animation-delay-600">
                    <div className="flex flex-col gap-2 text-center">
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                            Tools of the trade
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                            Technologies I work with
                        </h2>
                    </div>
                    <div className="relative space-y-3 overflow-hidden py-2">
                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent md:w-24" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent md:w-24" />
                        <SkillMarqueeRow items={skillsRow1} />
                        <SkillMarqueeRow items={skillsRow2} reverse />
                    </div>
                </div>
            </div>
        </section>
    )
}
