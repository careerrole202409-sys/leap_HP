const pluginRss = require("@11ty/eleventy-plugin-rss");
const { DateTime } = require("luxon");

module.exports = function(eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);

  // 日付をフォーマットするフィルター "date" を登録
  eleventyConfig.addFilter("date", (dateObj, format = "yyyy.MM.dd") => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat(format);
  });

  // 読了時間を計算するフィルター "readingTime" を登録
  // 英語・仏・独・西・韓は単語区切りの言語のため文字数ベースの計算だと過大評価になる。
  // 言語ごとに読書速度の基準（英語は語数、日本語・中国語は文字数）を分けて算出する。
  eleventyConfig.addFilter("readingTime", (content, locale) => {
    const text = String(content).replace(/<[^>]*>/g, " ");
    let minutes;
    if (["en", "fr", "de", "es", "ko"].includes(locale)) {
      const words = text.trim().split(/\s+/).filter(Boolean).length;
      minutes = Math.round(words / 220);
    } else {
      const chars = text.replace(/\s+/g, "").length;
      minutes = Math.round(chars / 500);
    }
    return minutes < 1 ? 1 : minutes;
  });

  // テンプレート一覧の並び替えフィルター "sortTemplates" を登録
  // ファイル名（例: ec_template_3）から種類と番号を読み取り、
  // 番号順 → 同じ番号の中は EC → HP → LP の順に並べる（種類が交互に並ぶ）。
  // 形式に合わないファイル名は末尾に回す。
  const TEMPLATE_TYPE_ORDER = ["ec", "hp", "lp"];
  eleventyConfig.addFilter("sortTemplates", (items) => {
    const key = (item) => {
      const m = /^([a-z]+)_template_(\d+)$/.exec(item.fileSlug);
      if (!m) return [Infinity, Infinity];
      const typeIndex = TEMPLATE_TYPE_ORDER.indexOf(m[1]);
      return [Number(m[2]), typeIndex === -1 ? TEMPLATE_TYPE_ORDER.length : typeIndex];
    };
    return [...items].sort((a, b) => {
      const [aNum, aType] = key(a);
      const [bNum, bType] = key(b);
      return aNum - bNum || aType - bType;
    });
  });

  // ===== 言語版の対応表（hreflang・言語切り替え用） =====
  // /<言語>/ 以下の同じパスのページを、同じページの言語違いとみなす。
  // 例：/ja/pricing/ と /fr/pricing/ は同じページ。
  const SITE_LOCALES = ["ja", "en", "zh-hans", "zh-hant", "fr", "de", "es", "ko"];
  const HREFLANG = { "ja": "ja", "en": "en", "zh-hans": "zh-Hans", "zh-hant": "zh-Hant", "fr": "fr", "de": "de", "es": "es", "ko": "ko" };
  const LOCALE_PATH_RE = new RegExp("^/(" + SITE_LOCALES.join("|") + ")/(.*)$");
  let alternatesMap = new Map();

  // コレクションはページの描画より先に作られるので、ここで対応表を作っておく
  eleventyConfig.addCollection("localeAlternates", (api) => {
    alternatesMap = new Map();
    for (const item of api.getAll()) {
      const m = typeof item.url === "string" ? LOCALE_PATH_RE.exec(item.url) : null;
      if (!m) continue;
      if (!alternatesMap.has(m[2])) alternatesMap.set(m[2], {});
      alternatesMap.get(m[2])[m[1]] = item.url;
    }
    return [];
  });

  // ページのURLから、ある言語版の一覧を返す（2言語以上あるときだけ）
  // 戻り値：[{ locale, hreflang, url }]（SITE_LOCALES の順）
  eleventyConfig.addFilter("localeAlternates", (url) => {
    const m = typeof url === "string" ? LOCALE_PATH_RE.exec(url) : null;
    if (!m) return [];
    const found = alternatesMap.get(m[2]) || {};
    const list = SITE_LOCALES.filter((l) => found[l]).map((l) => ({ locale: l, hreflang: HREFLANG[l], url: found[l] }));
    return list.length > 1 ? list : [];
  });

  // assetsフォルダをそのままdocs/assetsにコピー
  eleventyConfig.addPassthroughCopy("assets");
  
  // CNAMEファイルをそのままdocs/CNAMEにコピー
  eleventyConfig.addPassthroughCopy("CNAME");

  // Jekyll無効化ファイルをdocs/.nojekyllにコピー
  eleventyConfig.addPassthroughCopy(".nojekyll");

  return {
    dir: {
      input: ".",
      output: "docs"
    }
  };
};