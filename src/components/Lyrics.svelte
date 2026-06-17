<script>
  import { onMount, tick } from 'svelte';

  export let activeTrack;
  export let currentTime = 0;

  let container;
  let activeIndex = -1;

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
</script>

<div class="lyrics-view-box" bind:this={container}>
  <div class="lyrics-inner-scroller">
    {#if activeTrack && activeTrack.lyrics && activeTrack.lyrics.length > 0}
      {#each activeTrack.lyrics as line, index}
        <div class="lyric-line-item {index === activeIndex ? 'active' : ''}">
          {line.text}
        </div>
      {/each}
    {:else}
      <div class="lyric-line-item">暂无歌词</div>
    {/if}
  </div>
</div>

<!-- Suno Prompts Metadata Card -->
{#if activeTrack}
  <div class="suno-prompts-metadata-card">
    <div class="suno-meta-header">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
      Suno AI 创作参数
    </div>
    
    <div class="suno-field-row">
      <span class="suno-field-label">曲风标签:</span>
      <span class="suno-field-value">{activeTrack.style}</span>
    </div>
    
    <div class="suno-field-row">
      <span class="suno-field-label">创作提示:</span>
      <span class="suno-field-value suno-prompt-badge">{activeTrack.sunoStyle}</span>
    </div>
  </div>
{/if}
