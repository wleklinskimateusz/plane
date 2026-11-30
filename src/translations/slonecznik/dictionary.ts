import "server-only";

const dictionaries = {
    en: () => import("./en.json").then((module) => module.default),
    pl: () => import("./pl.json").then((module) => module.default),
};

export type SlonecznikTranslations = Awaited<
    ReturnType<typeof getSlonecznikTranslations>
>;

export const getSlonecznikTranslations = async (locale: string) =>
    dictionaries[locale === "pl" ? "pl" : "en"]();
