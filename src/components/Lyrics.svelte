<script>
  import { onMount, tick } from 'svelte';

  export let activeTrack;
  export let currentTime = 0;

  let container;
  let activeIndex = -1;
  let copyStatus = ''; // Track which field was copied: 'narration', 'style', 'sunoStyle', 'lyrics'

  // Track active lyric line based on currentTime
  $: {
    if (activeTrack && activeTrack.lyrics) {
      let foundIndex = -1;
      for (let i = 0; i < activeTrack.lyrics.length; i++) {
        if (currentTime >= activeTrack.lyrics[i].time) {
          foundIndex = i;
        } else {
          break;
        }
      }
      activeIndex = foundIndex;
    } else {
      activeIndex = -1;
    }
  }

  // Scroll the active lyric line to center of container
  $: if (activeIndex !== -1 && container) {
    tick().then(() => {
      const activeEl = container.querySelector('.lyric-line-item.active');
      if (activeEl) {
        const containerHeight = container.clientHeight;
        const activeOffsetTop = activeEl.offsetTop;
        const activeHeight = activeEl.clientHeight;
        container.scrollTop = activeOffsetTop - containerHeight / 2 + activeHeight / 2;
      }
    });
  }

  // Auto scroll to top when track changes
  $: if (activeTrack) {
    if (container) {
      container.scrollTop = 0;
    }
  }

  // Formatted lyrics text specifically for Suno AI copy-pasting
  $: sunoLyricsText = activeTrack && activeTrack.lyrics
    ? activeTrack.lyrics
        .map(line => {
          // If the line is an instrumental instruction, format it like Suno tag, e.g. [Acoustic Guitar Intro]
          if (line.text.startsWith('（') && line.text.endsWith('）')) {
            const inner = line.text.slice(1, -1);
            return `\n[${inner}]\n`;
          }
          return line.text;
        })
        .join('\n')
        .replace(/\n\n+/g, '\n\n') // remove double spaces
    : '';

  function handleCopy(text, type) {
    if (!navigator.clipboard) {
      // Fallback
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        triggerCopySuccess(type);
      } catch (err) {
        console.error('Fallback copy failed', err);
      }
      document.body.removeChild(textArea);
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      triggerCopySuccess(type);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  }

  function triggerCopySuccess(type) {
    copyStatus = type;
    setTimeout(() => {
      copyStatus = '';
    }, 2000);
  }
</script>

<!-- Outer container of lyrics screen -->
<div class="lyrics-view-box" bind:this={container}>
  <div class="lyrics-inner-scroller">
    {#if activeTrack && activeTrack.lyrics && activeTrack.lyrics.length > 0}
      {#each activeTrack.lyrics as line, index}
        <div class="lyric-line-item {index === activeIndex ? 'active' : ''}">
          {line.text}
        </div>
      {/each}
    {:else}
      <div class="lyric-line-item">暫無歌詞</div>
    {/if}
  </div>
</div>

<!-- Creation Console for Copy-Pasting Prompts & Narrations -->
{#if activeTrack}
  <div class="creator-console-panel glass-panel">
    <div class="console-tab-header">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
      </svg>
      創作複製控制台 (AI Prompts Copier)
    </div>

    <!-- 1. Minimax Narration Copy Block -->
    <div class="console-block">
      <div class="block-title-row">
        <span class="block-label">🎤 Minimax 旁白配音腳本</span>
        <button 
          type="button" 
          class="copy-console-btn {copyStatus === 'narration' ? 'copied' : ''}" 
          on:click={() => handleCopy(activeTrack.narration, 'narration')}
        >
          {copyStatus === 'narration' ? '已複製！' : '複製腳本'}
        </button>
      </div>
      <div class="block-text-content">{activeTrack.narration}</div>
    </div>

    <!-- 2. Suno Style Tags -->
    <div class="console-block-grid">
      <div class="console-block">
        <div class="block-title-row">
          <span class="block-label">🎵 Suno 歌曲風格 (Style)</span>
          <button 
            type="button" 
            class="copy-console-btn {copyStatus === 'style' ? 'copied' : ''}" 
            on:click={() => handleCopy(activeTrack.sunoStyle, 'style')}
          >
            {copyStatus === 'style' ? '已複製！' : '複製風格'}
          </button>
        </div>
        <div class="block-text-content monospace-font">{activeTrack.sunoStyle}</div>
      </div>
    </div>

    <!-- 3. Suno Lyrics Copy Block -->
    <div class="console-block" style="margin-top: 10px;">
      <div class="block-title-row">
        <span class="block-label">📝 Suno 歌詞格式 (Lyrics)</span>
        <button 
          type="button" 
          class="copy-console-btn {copyStatus === 'lyrics' ? 'copied' : ''}" 
          on:click={() => handleCopy(sunoLyricsText, 'lyrics')}
        >
          {copyStatus === 'lyrics' ? '已複製！' : '複製歌詞'}
        </button>
      </div>
      <pre class="block-text-content pre-wrap-font">{sunoLyricsText}</pre>
    </div>
  </div>
{/if}

<style>
  /* Local styling for creator console dashboard */
  .creator-console-panel {
    margin-top: 20px;
    padding: 16px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    text-align: left;
  }

  .console-tab-header {
    font-family: var(--font-display);
    font-size: 12px;
    font-weight: 700;
    color: var(--accent-color);
    text-transform: uppercase;
    letter-spacing: 1.5px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding-bottom: 8px;
  }

  .console-block {
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    padding: 10px 12px;
    border: 1px solid rgba(255, 255, 255, 0.03);
  }

  .block-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .block-label {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
  }

  .copy-console-btn {
    background: rgba(var(--accent-color-rgb), 0.12);
    border: 1px solid rgba(var(--accent-color-rgb), 0.3);
    color: var(--accent-color);
    font-size: 10px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .copy-console-btn:hover {
    background: var(--accent-color);
    color: #fff;
    box-shadow: 0 0 8px var(--accent-glow);
  }

  .copy-console-btn.copied {
    background: #10b981;
    border-color: #10b981;
    color: #fff;
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
  }

  .block-text-content {
    font-size: 12px;
    line-height: 1.6;
    color: var(--text-primary);
    word-break: break-all;
    max-height: 120px;
    overflow-y: auto;
  }

  .monospace-font {
    font-family: monospace;
    background: rgba(0, 0, 0, 0.3);
    padding: 6px;
    border-radius: 4px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  .pre-wrap-font {
    white-space: pre-wrap;
    font-family: var(--font-sans);
    background: rgba(0, 0, 0, 0.3);
    padding: 6px;
    border-radius: 4px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    max-height: 200px;
    overflow-y: auto;
  }
</style>
