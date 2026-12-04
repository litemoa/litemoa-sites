export interface StaffMember {
  name: string;
  role: string;
  introduction?: string;
  handle?: string;
  links?: { label: string; href: string }[];
}

// 公開する名前・役割を運営から確認後に追加する。架空のメンバーは載せない。
export const staff: StaffMember[] = [
  {
    name: 'Neniya',
    role: '鯖主',
    introduction: '鯖主なのに、なぜかゲーム内で鯖民や運営に殺されそうになったりしています。自分も普段はプレイヤーとしてサーバーで遊んでいるので、気軽に話しかけてください。よく放置してるのでご注意を……（YouTube見てるんよ、たぶん）',
    links: [
      { label: 'Twitch · neniya222', href: 'https://www.twitch.tv/neniya222' },
      { label: 'X · neniya222', href: 'https://x.com/neniya222' },
      { label: 'YouTube · Neniya', href: 'https://www.youtube.com/channel/UCbwF4kg0khdbvk8O1JRFyEQ' },
    ],
  },
  {
    name: 'dot.com',
    role: 'スタッフ',
    handle: 'dot.1245',
    introduction: 'どこにでもいるバイブコーダー。common vibe coder (why not?) Arch droid17。好きなフォントはM+とCobalt+JPN NF。たけのこ派。きのこは柄が粉砕してるのを見て悲しくなる。somehow I have a domain. I Love ChatGPT。#DontMakeMEMEwizAI #AntiBRAINROT #AntiLINE&Yahoo。Nitroが切れるまでGruvboxにしてみよ。',
    links: [
      { label: 'dot1245.net', href: 'https://dot1245.net/' },
      { label: 'GitHub · dot-1245', href: 'https://github.com/dot-1245' },
      { label: 'Steam · dot-1245', href: 'https://steamcommunity.com/profiles/76561199340967978' },
    ],
  },
  { name: 'キツツキ', role: 'スタッフ', introduction: 'こんにちは' },
];
