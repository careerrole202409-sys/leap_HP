// 仏・独・西・韓・繁体字のテンプレート詳細ページのタイトルと説明。
// 文言は前付けの name_i18n・description_i18n と _data/i18n/<言語>.json から作る。
// それ以外の言語は前付けの title・description をそのまま使う。
const tr = (data) => (data.i18n && data.i18n[data.locale] && data.name_i18n && data.name_i18n[data.locale]) ? data.i18n[data.locale] : null;

module.exports = {
  eleventyComputed: {
    title: (data) => {
      const t = tr(data);
      return t ? `${data.name_i18n[data.locale]} | ${t.templateDetail.meta_title_suffix[data.type]} | Leap` : data.title;
    },
    description: (data) => {
      const t = tr(data);
      return t ? `${data.description_i18n[data.locale]} ${t.templateDetail.meta_description_suffix}`.trim() : data.description;
    },
  },
};
