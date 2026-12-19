/**
 * 宿の写真。本物の写真が届くまでの見本として、AI で生成したイメージ写真を使っている（写真ライブラリと Figma の画像生成）。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import goemon from './goemon.webp'
import hidagyu from './hidagyu.webp'
import lake from './lake.webp'
import mountain from './mountain.webp'
import river from './river.webp'
import road from './road.webp'
import room1 from './room1.webp'
import room2 from './room2.webp'
import rotenburo from './rotenburo.webp'
import tkg from './tkg.webp'

type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（五右衛門風呂の貸切露天） */
  hero: goemon,
  /** アクセス・ご利用案内・お知らせのページの上（山あいの道） */
  exterior: road,
  /** トップの WELCOME の3つ目（北アルプスの山並み） */
  welcome: mountain,
  /** 館内のページの上・トップの写真の2枚目・館内の1つ目（男女別の露天風呂） */
  lounge: rotenburo,
  /** 客室（8畳の和室） */
  room1,
  /** 客室（7畳半の和室） */
  room2,
  /** お料理（飛騨牛の夕食） */
  meal1: hidagyu,
  /** お料理（朝食の卵かけご飯） */
  meal2: tkg,
  /** 土地の恵み（岩魚・アマゴの棲む清流） */
  food: river,
  /** 周辺の景色（北アルプスの山並み） */
  spot1: mountain,
  /** 周辺の景色（周辺観光のページの上。紅葉の湖と山） */
  spot2: lake,
  /** 温泉（五右衛門風呂の貸切露天） */
  bath1: goemon,
  /** 温泉（山を眺める露天風呂） */
  bath2: rotenburo,
}
