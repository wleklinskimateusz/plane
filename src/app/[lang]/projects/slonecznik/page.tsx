import Image from "next/image";
import { getSlonecznikTranslations } from "@/translations/slonecznik/dictionary";
import Link from "next/link";
import { VideoSection } from "../../../../components/VideoSection";
import { Timeline } from "@/components/timeline";
import { Financing } from "@/components/Financing";

export const generateMetadata = async ({
    params,
}: {
    params: Promise<{ lang: string }>;
}) => {
    const { lang } = await params;
    if (lang === "pl") {
        return {
            title: "Słonecznik",
            description:
                "Nasz pierwszy samolot solarny tworzony przy użyciu form.",
        };
    }
    return {
        title: "Słonecznik",
        description:
            "Our first solar plane created using molds. Its design allows for a smooth wing surface, which is crucial for achieving high aerodynamic efficiency.",
    };
}

export default async function Slonecznik({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const slonecznikTranslations = await getSlonecznikTranslations(lang);
    return (
        <div className="mx-auto flex w-full flex-col">
            <section className="relative h-screen w-full">
                <Image
                    src="/slonecznik/hero.jpg"
                    alt="Hands laying glass fiber on top of the pv cells in the mold"
                    priority
                    fill
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center px-4 py-40 text-center md:items-end md:px-20">
                    <div className="max-w-3xl rounded-lg bg-black/60 px-4 py-8 backdrop-blur-sm md:px-6 md:py-12">
                        <h1 className="mb-4 font-serif text-3xl font-bold text-white md:mb-6 md:text-6xl">
                            {slonecznikTranslations.hero.title}
                        </h1>
                        <p className="text-sm text-white/90 md:text-2xl">
                            {slonecznikTranslations.hero.description}
                        </p>
                        <Link
                            scroll
                            href="#video"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white/20 px-6 py-3 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/30 md:mt-8 md:px-8 md:py-4 md:text-lg"
                        >
                            {slonecznikTranslations.hero.cta}
                        </Link>
                    </div>
                </div>
            </section>
            {/* Video Section */}

            {/* <VideoSection
                translations={slonecznikTranslations.video}
                youtubeVideoId="lTvj2o56lqw"
                thumbnailSrc="/swierszcz/thumbnail.jpg"
            /> */}
            {/* Timeline Section */}
            <section className="bg-gray-50 py-16">
                <div className="mx-auto max-w-[1680px]">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-serif text-4xl font-bold text-gray-900">
                            {slonecznikTranslations.timeline.title}
                        </h2>
                        <p className="text-xl text-gray-600">
                            {slonecznikTranslations.timeline.description}
                        </p>
                    </div>
                    <div className="px-16">
                        <Timeline items={slonecznikTranslations.timeline.items} circleImageSrc={slonecznikTranslations.timeline.circleImageSrc} />
                    </div>
                </div>
            </section>
            <section className="bg-white py-16">
                <div className="mx-auto max-w-[1680px] px-16">
                    <Financing financing={slonecznikTranslations.financing} />
                </div>
            </section>
        </div>
    );
}