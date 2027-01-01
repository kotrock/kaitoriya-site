// アイキャッチ画像がない記事の「コードで描くアイキャッチ」に使う文字・アイコン。
// 文字は各記事の title / h1 の言葉をそのまま使う（新しいキャッチコピーは作らない）。
import {
  SearchIcon,
  TruckIcon,
  LockIcon,
  CheckCircleIcon,
  StarIcon,
  BoxIcon,
  StoreIcon,
} from "@/components/Icons";
import { firstTimeBonusTiers } from "@/data/site";

export const codeEyecatchBySlug = {
  // title: "仮査定とスピード買取の違い｜DVD・ブルーレイ宅配買取の選び方 | アダルトDVD買取の高買屋"
  "karisatei-speed-kaitori-chigai": {
    line1: "DVD・ブルーレイ宅配買取の選び方",
    line2: "仮査定とスピード買取の違い",
    icons: [SearchIcon, TruckIcon, LockIcon, CheckCircleIcon],
    label: `${firstTimeBonusTiers.tier1.minCount}本から`,
  },
  // title: "レーベル別の買取相場 | 買取コラム | アダルトDVD買取の高買屋"
  "label-souba": {
    line1: "買取コラム",
    line2: "レーベル別の買取相場",
    icons: [StarIcon, SearchIcon, BoxIcon],
  },
  // title: "アダルトDVDを売りたい方へ｜どこで売るのが正解？売却方法4つを比較【2026年版】"
  // h1: "アダルトDVDはどこで売るのが正解？買取方法4つを比較"
  "adult-dvd-kaitori-takaku-uru": {
    line1: "アダルトDVDを売りたい方へ",
    line2: "アダルトDVDはどこで売るのが正解？買取方法4つを比較",
    icons: [StoreIcon, TruckIcon, SearchIcon, LockIcon],
    label: `${firstTimeBonusTiers.tier1.minCount}本から`,
  },
};
