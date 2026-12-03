// 忍者AdMaxの管理画面から発行された広告ID。別枠には別のIDを設定します。
export const adSlots: Record<'footer' | 'home', string | null> = {
  footer: '3c0f3055576e375f9155694a93a52057',
  home: null, // 2つ目の広告タグを作成後、/o/ に続くIDを設定してください。
};

export function adSource(placement: keyof typeof adSlots): string | null {
  const id = adSlots[placement];
  if (!id) return null;
  if (!/^[a-f0-9]{32}$/.test(id)) throw new Error(`Invalid AdMax ID for ${placement}`);
  return `https://adm.shinobi.jp/o/${id}`;
}
