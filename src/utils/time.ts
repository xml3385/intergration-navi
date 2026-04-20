import dayjs from 'dayjs'

export function getPercentageOfDay(nowDate?: Date) {
  const startOfDay = dayjs().startOf('day')
  const now = nowDate ? dayjs(nowDate) : dayjs()
  const msFromStart = now.diff(startOfDay)
  const msInDay = 24 * 60 * 60 * 1000
  return msFromStart / msInDay
}

export function sleep(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

export function getPercentageOfSomeDay(date: string) {
  const [hour, minute, seconds] = date.split(' ')?.[1].split(':')
  return (+hour * 60 * 60 + +minute * 60 + +seconds) / (24 * 60 * 60)
}

export function isToday(dateString: string): boolean {
  const date = new Date(dateString)
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export function formatTime(time: number) {
  if (!time) return '-'
  // 创建一个新的 dayjs 实例，确保使用毫秒时间戳
  return dayjs(Number(time)).format('YYYY-MM-DD HH:mm:ss')
}

