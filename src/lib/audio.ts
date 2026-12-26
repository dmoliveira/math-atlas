export function clock(n: number) {
  return Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
}

export function playSolo(el: HTMLAudioElement) {
  for (const other of document.querySelectorAll('audio')) {
    if (other !== el && !other.paused) other.pause()
  }
}
