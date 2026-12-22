<script setup lang="ts">
import { RiCheckLine, RiFileCopyLine } from '@remixicon/vue'

interface InvokerCommandEvent extends Event {
  command: string
  source: Element | null
}

const props = withDefaults(defineProps<{
  targetId: string
  label: string
  tooltip?: string
}>(), {
  tooltip: 'Copy'
})

const buttonRef = ref<HTMLButtonElement | null>(null)
const status = ref<'idle' | 'copied' | 'failed'>('idle')
const liveMessage = ref('')

let lastMessage = ''
let timer: ReturnType<typeof setTimeout> | undefined
let cleanup: (() => void) | undefined

function report(ok: boolean) {
  if (timer) clearTimeout(timer)
  status.value = 'idle'
  liveMessage.value = ''

  let message = ok ? 'Copied' : 'Copy failed'
  if (message === lastMessage) {
    message += '\u00A0'
  }
  lastMessage = message

  requestAnimationFrame(() => {
    status.value = ok ? 'copied' : 'failed'
    liveMessage.value = message
  })

  timer = setTimeout(() => {
    status.value = 'idle'
    liveMessage.value = ''
  }, 2000)
}

async function copy(target: HTMLElement | null) {
  if (!target) return
  const text = (
    target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
      ? target.value
      : target.innerText
  ).trim()
  if (!text) return

  try {
    await navigator.clipboard.writeText(text)
    report(true)
  } catch {
    report(false)
  }
}

onMounted(() => {
  const button = buttonRef.value
  if (!button) return

  if ('CommandEvent' in window) {
    const onCommand = (event: Event) => {
      const cmdEvent = event as InvokerCommandEvent
      if (cmdEvent.source === button && cmdEvent.command === '--copy') {
        copy(cmdEvent.target as HTMLElement | null)
      }
    }
    document.addEventListener('command', onCommand, true)
    cleanup = () => document.removeEventListener('command', onCommand, true)
  } else {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return
      const target = document.getElementById(props.targetId)
      if (target) copy(target)
    }
    button.addEventListener('click', onClick)
    cleanup = () => button.removeEventListener('click', onClick)
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <span class="copy">
    <button
      ref="buttonRef"
      type="button"
      class="copy-button"
      command="--copy"
      :commandfor="targetId"
      :aria-label="label"
      :data-tooltip="tooltip"
      :data-copied="status === 'copied' ? '' : undefined"
      :data-failed="status === 'failed' ? '' : undefined"
    >
      <RiCheckLine v-if="status === 'copied'" aria-hidden="true" />
      <RiFileCopyLine v-else aria-hidden="true" />
    </button>
    <span
      class="copy-tip"
      role="status"
      :data-visible="status !== 'idle' ? '' : undefined"
    >{{ liveMessage }}</span>
  </span>
</template>

<style scoped lang="scss">
.copy {
  position: relative;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}

.copy-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 2rem;
  min-block-size: 2rem;
  padding: 0.25rem;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;

  &:hover,
  &:focus-visible {
    color: var(--body-text-color);
    background-color: var(--surface-subtle);
  }

  &[data-copied] {
    color: var(--primary);
  }

  &[data-copied]::after,
  &[data-failed]::after {
    opacity: 0;
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
}

@media (pointer: coarse) {
  .copy-button {
    min-inline-size: 2.5rem;
    min-block-size: 2.5rem;
  }
}

.copy-tip {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  padding: 5px 9px;
  border-radius: 4px;
  background-color: #333333;
  color: var(--body-text-color);
  font-size: 0.75rem;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -4px);
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 10;

  &[data-visible] {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .copy-button {
    transition: none;
  }

  .copy-tip {
    transform: translate(-50%, 0);
    transition: opacity 0.15s ease;
  }
}
</style>
