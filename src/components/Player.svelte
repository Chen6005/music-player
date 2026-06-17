<script>
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';

  export let activeTrack;
  export let isPlaying = false;
  export let isStoryMode = true; // Default to Story Mode (narration + song)
  export let currentAudioMode = 'narration'; // 'narration' or 'song'
  export let currentTime = 0;
  export let duration = 0;

  const dispatch = createEventDispatcher();
  
  let audioElement;
  let volume = 0.8;
  let isMuted = false;
  let isDemoMode = false; // Simulated ticking when audio files are missing
  let demoInterval;

  // Track state change
  $: if (activeTrack) {
    stopDemo();
    // In story mode, we start with narration. Otherwise, we start with song.
    currentAudioMode = isStoryMode ? 'narration' : 'song';
    currentTime = 0;
    duration = 0;
    
    // If playing, load and play new track source
    if (isPlaying) {
      loadAndPlay();
    }
  }

  // Handle Play/Pause trigger from parent
  $: if (isPlaying) {
    if (audioElement && audioElement.paused && !isDemoMode) {
      audioElement.play().catch(handleAudioPlayError);
    } else if (isDemoMode && !demoInterval) {
      startDemo();
    }
  } else {
    if (audioElement && !audioElement.paused) {
      audioElement.pause();
    }
    stopDemo();
  }

  function handleAudioPlayError(err) {
    console.warn("Audio play failed, entering demo mode simulation:", err);
    startDemo();
  }

  // Audio source resolution
  $: currentSrc = activeTrack 
    ? (currentAudioMode === 'narration' ? activeTrack.narrationSrc : activeTrack.audioSrc)
    : '';

  function loadAndPlay() {
    if (isDemoMode) {
      startDemo();
      return;
    }

    if (audioElement) {
      audioElement.src = currentSrc;
      audioElement.load();
      
      // Attempt to play
      const playPromise = audioElement.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // File probably doesn't exist yet, activate Demo simulation
          console.warn("Audio file not found or load blocked. Activating demo simulation.", error);
          startDemo();
        });
      }
    }
  }

  function togglePlay() {
    isPlaying = !isPlaying;
    dispatch('playstate', { isPlaying });
    if (isPlaying) {
      loadAndPlay();
    } else {
      if (audioElement) audioElement.pause();
      stopDemo();
    }
  }

  function toggleMode() {
    isStoryMode = !isStoryMode;
    currentAudioMode = isStoryMode ? 'narration' : 'song';
    currentTime = 0;
    duration = 0;
    dispatch('modestate', { isStoryMode });
    if (isPlaying) {
      loadAndPlay();
    }
  }

  function skipNarration() {
    if (currentAudioMode === 'narration') {
      currentAudioMode = 'song';
      currentTime = 0;
      duration = 0;
      dispatch('skipnarration');
      if (isPlaying) {
        loadAndPlay();
      }
    }
  }

  // Demo simulation mode
  function startDemo() {
    isDemoMode = true;
    stopDemo();
    
    // Set standard mock durations
    duration = currentAudioMode === 'narration' ? 10 : 45; // short times for easy previewing
    currentTime = 0;
    
    demoInterval = setInterval(() => {
      if (currentTime < duration) {
        currentTime += 1;
        dispatch('timeupdate', { currentTime });
      } else {
        handleTrackEnded();
      }
    }, 1000);
  }

  function stopDemo() {
    if (demoInterval) {
      clearInterval(demoInterval);
      demoInterval = null;
    }
  }

  // Native audio elements handlers
  function handleTimeUpdate() {
    if (!isDemoMode && audioElement) {
      currentTime = audioElement.currentTime;
      dispatch('timeupdate', { currentTime });
    }
  }

  function handleLoadedMetadata() {
    if (!isDemoMode && audioElement) {
      duration = audioElement.duration;
      isDemoMode = false;
    }
  }

  function handleAudioError() {
    // Fail gracefully and trigger demo simulation
    if (!isDemoMode) {
      startDemo();
    }
  }

  function handleTrackEnded() {
    stopDemo();
    if (currentAudioMode === 'narration' && isStoryMode) {
      // Transition from narration to song
      currentAudioMode = 'song';
      currentTime = 0;
      duration = 0;
      if (isPlaying) {
        loadAndPlay();
      }
    } else {
      // Song ended, tell parent to go next
      dispatch('trackended');
    }
  }

  // Scrub progress
  function handleScrub(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const targetTime = percentage * duration;
    
    currentTime = targetTime;
    dispatch('timeupdate', { currentTime });
    
    if (!isDemoMode && audioElement) {
      audioElement.currentTime = targetTime;
    }
  }

  // Volume controls
  function handleVolumeChange(e) {
    volume = parseFloat(e.target.value);
    isMuted = volume === 0;
    if (audioElement) {
      audioElement.volume = volume;
      audioElement.muted = isMuted;
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (audioElement) {
      audioElement.muted = isMuted;
    }
  }

  function goPrev() {
    dispatch('prev');
  }

  function goNext() {
    dispatch('next');
  }

  function formatTime(secs) {
    if (isNaN(secs)) return "00:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  onMount(() => {
    if (audioElement) {
      audioElement.volume = volume;
    }
  });

  onDestroy(() => {
    stopDemo();
  });
</script>

<audio 
  bind:this={audioElement}
  on:timeupdate={handleTimeUpdate}
  on:loadedmetadata={handleLoadedMetadata}
  on:ended={handleTrackEnded}
  on:error={handleAudioError}
></audio>

<!-- Aside card for controls -->
<div class="player-aside glass-panel">
  <!-- Cover Box -->
  <div class="album-cover-box">
    <div class="cover-wrapper {isPlaying ? 'playing' : ''}">
      <div class="cover-inner-disc" style="background-image: url('/album_cover.png'); background-size: cover; background-position: center;">
        <span class="disc-art-node" style="color: rgba(255,255,255,0.7); text-shadow: 0 0 10px rgba(0,0,0,0.8); z-index: 5;">
          {activeTrack ? activeTrack.id : '0'}
        </span>
        <div class="center-hole"></div>
      </div>
    </div>
    
    {#if activeTrack}
      <div class="track-details-block">
        <h2 class="track-title">{activeTrack.title}</h2>
        <span class="track-style-badge">{activeTrack.style.split(',')[0]}</span>
      </div>
    {/if}
  </div>

  <!-- Central Player Controls -->
  <div class="player-controls-panel">
    <!-- Mode Toggle (Story Mode vs Song Mode) -->
    <div class="mode-toggle-section">
      <button 
        type="button" 
        class="mode-toggle-btn {isStoryMode ? 'active' : ''}" 
        on:click={toggleMode}
        title="开启后将先播放配音旁白，再播放音乐曲目"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
          <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 19v4M8 23h8"/>
        </svg>
        故事电台模式
      </button>
      <button 
        type="button" 
        class="mode-toggle-btn {!isStoryMode ? 'active' : ''}" 
        on:click={toggleMode}
        title="仅播放 Suno 生成的音乐歌曲"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18V5l12-2v13M9 9l12-2"/>
          <circle cx="6" cy="18" r="3"/>
          <circle cx="18" cy="16" r="3"/>
        </svg>
        纯音乐模式
      </button>
    </div>

    <!-- Timeline Slider -->
    <div class="timeline-slider-box">
      <!-- svelte-ignore a11y-click-events-have-key-events -->
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <div class="progress-slider-wrapper" on:click={handleScrub}>
        <div class="progress-bar-fill" style="width: {duration > 0 ? (currentTime / duration) * 100 : 0}%"></div>
        <div class="progress-indicator-dot" style="left: {duration > 0 ? (currentTime / duration) * 100 : 0}%"></div>
      </div>
      <div class="time-row">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>

    <!-- Master Buttons -->
    <div class="action-buttons-row">
      <!-- Prev -->
      <button type="button" class="action-btn-circle" on:click={goPrev} title="上一章">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="19 20 9 12 19 4 19 20"/>
          <line x1="5" y1="19" x2="5" y2="5"/>
        </svg>
      </button>

      <!-- Play / Pause -->
      <button type="button" class="action-btn-circle play-pause-master" on:click={togglePlay} title={isPlaying ? "暂停" : "播放"}>
        {#if isPlaying}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="4" x2="18" y2="20"/>
            <line x1="6" y1="4" x2="6" y2="20"/>
          </svg>
        {:else}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 2px;">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        {/if}
      </button>

      <!-- Next -->
      <button type="button" class="action-btn-circle" on:click={goNext} title="下一章">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="5 4 15 12 5 20 5 4"/>
          <line x1="19" y1="5" x2="19" y2="19"/>
        </svg>
      </button>
    </div>

    <!-- Extra controls (Mute, Volume, Indicator) -->
    <div class="extra-controls-row">
      <!-- Volume control -->
      <div class="volume-wrapper">
        <button type="button" class="action-btn-circle" on:click={toggleMute} style="padding: 0;">
          {#if isMuted || volume === 0}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="1" y1="1" x2="23" y2="23"/>
              <path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z"/>
            </svg>
          {:else if volume < 0.5}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          {:else}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          {/if}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.05" 
          bind:value={volume} 
          on:input={handleVolumeChange}
          class="volume-slider" 
          title="音量调节"
        />
      </div>

      <!-- Demo Badge -->
      {#if isDemoMode}
        <span 
          style="font-size: 9px; color: #f59e0b; background: rgba(245, 158, 11, 0.1); padding: 2px 6px; border-radius: 8px; border: 1px solid rgba(245, 158, 11, 0.2);"
          title="由于本地未检测到您的 MP3 音频，系统已为您自动启动了虚拟时间流演示（包含自动切歌、字幕滚动等）"
        >
          演示模式
        </span>
      {/if}

      <!-- Skip narration shortcut -->
      {#if currentAudioMode === 'narration' && isPlaying}
        <button 
          type="button"
          style="font-size: 11px; color: var(--accent-color); border: 1px solid rgba(var(--accent-color-rgb), 0.3); background: rgba(var(--accent-color-rgb), 0.05); padding: 2px 8px; border-radius: 12px; cursor: pointer; transition: all 0.2s;"
          on:click={skipNarration}
          title="跳过配音，直接播放歌曲"
        >
          跳过旁白
        </button>
      {/if}
    </div>
  </div>
</div>
