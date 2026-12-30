import type { ErrorText } from './types'

/** Chinese for the error pages (components/ErrorScreen.tsx), by error. The English is in that file; change both together. */
const words: Record<string, ErrorText> = {
  '404': {
    badge: '未找到页面',
    title: '找不到此页面',
    message: '此页面已移动或不存在。请检查网址，或从首页重新开始。',
  },
  '500': {
    badge: '出错了',
    title: '出了点问题',
    message: '页面无法加载。请重试。如果问题持续出现，请致电或留言给我们。',
  },
  '501': {
    badge: '尚未开放',
    title: '尚未准备好',
    message: '网站的这一部分仍在制作中。',
  },
  '502': {
    badge: '连接问题',
    title: '连接出现问题',
    message: '网站没有及时收到响应。请稍后再试。',
  },
  '503': {
    badge: '即将恢复',
    title: '暂时维护中',
    message: '我们正在更新网站。请几分钟后再来。',
  },
  '504': {
    badge: '响应超时',
    title: '等待时间过长',
    message: '网站响应时间过长。请检查网络后重试。',
  },
  'server-error': {
    badge: '无法连接',
    title: '无法连接',
    message: '无法连接到网站。请检查网络连接后重试。',
  },
}

export default words
