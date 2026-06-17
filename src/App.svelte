<script>
  import { tracks, phases } from './data/tracks.js';
  import Player from './components/Player.svelte';
  import TrackList from './components/TrackList.svelte';
  import Lyrics from './components/Lyrics.svelte';

  // Playback state
  let activeTrackId = 1;
  let isPlaying = false;
  let isStoryMode = true;
  let currentAudioMode = 'narration';
  let currentTime = 0;
  let duration = 0;

  // Reactively compute active track and its phase
  $: activeTrack = tracks.find(t => t.id === activeTrackId);
  $: activePhase = activeTrack ? phases.find(p => p.id === activeTrack.phaseId) : null;

  // Event handlers
  function handlePlayState(e) {
    isPlaying = e.detail.isPlaying;
  }

  function handleModeState(e) {
    isStoryMode = e.detail.isStoryMode;
  }

  function handleTimeUpdate(e) {
    currentTime = e.detail.currentTime;
  }

  function handleTrackSelect(e) {
    activeTrackId = e.detail.id;
    // When manually selecting a track, start playing it
    isPlaying = true;
  }

  function handleTrackEnded() {
    // Auto-advance to the next track
    if (activeTrackId < tracks.length) {
      activeTrackId += 1;
    } else {
      // Loop back to track 1 or stop playing
      isPlaying = false;
      activeTrackId = 1;
    }
  }

  function handlePrev() {
    if (activeTrackId > 1) {
      activeTrackId -= 1;
    } else {
      activeTrackId = tracks.length; // Loop to end
    }
    isPlaying = true;
  }

  function handleNext() {
    if (activeTrackId < tracks.length) {
      activeTrackId += 1;
    } else {
      activeTrackId = 1; // Loop to start
    }
    isPlaying = true;
  }

  function skipNarration() {
    currentAudioMode = 'song';
    currentTime = 0;
  }
</script>

<div class="app-shell phase-theme-{activeTrack ? activeTrack.phaseId : 1}">
  <!-- Top Header bar -->
  <header class="app-header-bar">
    <div class="header-logo-group">
      <div class="logo-glow-dot"></div>
      <h1 class="header-main-title">独处王权 <span class="title-sub">Sovereign of Solitude</span></h1>
    </div>
    <div class="branding-tag-label">
      <span>清河左岸 企划出品</span>
    </div>
  </header>

  <!-- Main interactive interface -->
  <main class="main-container">
    <!-- Left column: Cover and controls -->
    <Player 
      {activeTrack}
      {isPlaying}
      {isStoryMode}
      bind:currentAudioMode
      bind:currentTime
      bind:duration
      on:playstate={handlePlayState}
      on:modestate={handleModeState}
      on:timeupdate={handleTimeUpdate}
      on:trackended={handleTrackEnded}
      on:prev={handlePrev}
      on:next={handleNext}
      on:skipnarration={skipNarration}
    />

    <!-- Middle column: Narration overlay / Scrolling Lyrics -->
    <section class="story-screen-panel glass-panel">
      <div class="screen-header">
        <span class="album-concept-badge">
          {#if activePhase}
            {activePhase.name.split('：')[0]} · 第 {activeTrackId} 章
          {:else}
            概念叙事
          {/if}
        </span>
        <div class="status-indicator">
          {#if isPlaying}
            <div class="status-light-pulse"></div>
            <span>{currentAudioMode === 'narration' ? '旁白过渡中...' : '音乐播放中...'}</span>
          {:else}
            <span>已暂停</span>
          {/if}
        </div>
      </div>

      <div class="screen-content-area">
        <!-- Story Narration Transition Screen -->
        {#if isStoryMode && currentAudioMode === 'narration'}
          <div class="narration-overlay-box">
            <span class="narration-badge">过渡旁白 (Voiceover)</span>
            <p class="narration-text-content">
              {activeTrack ? activeTrack.narration : ''}
            </p>
            <div class="narration-footer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
              </svg>
              <span>由 Minimax 声音模型合成录制</span>
            </div>
          </div>
        {/if}

        <!-- Song Lyrics & Suno metadata screen -->
        <Lyrics {activeTrack} {currentTime} />
      </div>
    </section>

    <!-- Right column: Tracklist -->
    <TrackList 
      {tracks}
      {phases}
      activeTrackId={activeTrackId}
      {isPlaying}
      on:select={handleTrackSelect}
    />
  </main>

  <!-- Global Footer -->
  <footer class="app-brand-footer">
    <p>© 2026 <a href="https://github.com" target="_blank" rel="noreferrer">清河左岸</a>. All rights reserved. | 概念由 AI 创作辅助生成</p>
  </footer>
</div>

<style>
  /* Header & App Outer Layout styles */
  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    width: 100%;
    transition: all 1s ease;
  }

  .app-header-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: rgba(7, 6, 15, 0.6);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    z-index: 50;
  }

  .header-logo-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-glow-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent-color);
    box-shadow: 0 0 10px var(--accent-color);
    transition: background-color 0.8s, box-shadow 0.8s;
  }

  .header-main-title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin: 0;
    color: #fff;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .title-sub {
    font-size: 11px;
    font-weight: 400;
    color: var(--text-secondary);
    letter-spacing: 0.5px;
    opacity: 0.7;
    margin-top: 2px;
  }

  .branding-tag-label {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1px;
    color: var(--text-primary);
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }

  /* Responsive styling shifts */
  @media (max-width: 850px) {
    .app-header-bar {
      flex-direction: column;
      gap: 10px;
      text-align: center;
    }
  }
</style>
