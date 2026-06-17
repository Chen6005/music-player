<script>
  import { createEventDispatcher } from 'svelte';
  
  export let tracks = [];
  export let phases = [];
  export let activeTrackId = 1;
  export let isPlaying = false;

  const dispatch = createEventDispatcher();

  function selectTrack(trackId) {
    dispatch('select', { id: trackId });
  }

  // Get tracks belonging to a specific phase
  function getTracksByPhase(phaseId) {
    return tracks.filter(t => t.phaseId === phaseId);
  }
</script>

<div class="tracklist-sidebar glass-panel">
  <div class="sidebar-header-box">
    <div class="sidebar-title">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18V5l12-2v13M9 9l12-2M9 13H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2Z"/>
      </svg>
      成长章节目录
      <span class="sidebar-badge">{tracks.length} 首</span>
    </div>
  </div>

  <div class="scrollable-playlist-area">
    {#each phases as phase}
      <div class="phase-grouping-section">
        <div class="phase-section-title" title={phase.desc}>
          {phase.name}
        </div>
        {#each getTracksByPhase(phase.id) as track}
          <button 
            type="button"
            class="playlist-track-row {track.id === activeTrackId ? 'active' : ''} phase-theme-{phase.id}" 
            on:click={() => selectTrack(track.id)}
          >
            <div class="track-index-col">
              {#if track.id === activeTrackId && isPlaying}
                <!-- Small playing wave effect -->
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="10" width="4" height="4">
                    <animate attributeName="height" values="4;18;4" dur="0.8s" repeatCount="indefinite" />
                    <animate attributeName="y" values="10;3;10" dur="0.8s" repeatCount="indefinite" />
                  </rect>
                  <rect x="10" y="10" width="4" height="4">
                    <animate attributeName="height" values="4;20;4" dur="0.6s" repeatCount="indefinite" />
                    <animate attributeName="y" values="10;2;10" dur="0.6s" repeatCount="indefinite" />
                  </rect>
                  <rect x="18" y="10" width="4" height="4">
                    <animate attributeName="height" values="4;15;4" dur="0.7s" repeatCount="indefinite" />
                    <animate attributeName="y" values="10;5;10" dur="0.7s" repeatCount="indefinite" />
                  </rect>
                </svg>
              {:else}
                {String(track.id).padStart(2, '0')}
              {/if}
            </div>
            <div class="track-meta-col">
              <div class="track-meta-title">{track.title}</div>
              <div class="track-meta-genre">{track.style.split(',')[0]}</div>
            </div>
            {#if track.id === activeTrackId}
              <div class="status-icon-col">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              </div>
            {/if}
          </button>
        {/each}
      </div>
    {/each}
  </div>
</div>
