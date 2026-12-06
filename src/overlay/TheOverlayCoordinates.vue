<script setup lang="ts">
import { useStore } from '@nanostores/vue';
import { computed } from 'vue';
import { formatCoordinates } from '../engine/stages/globe/coordinates';
import { $viewCenter } from '../state/globeStore';
import { AUTHOR } from '../data/author';
import { useUi } from './useUi';

const { text: ui } = useUi();
const center = useStore($viewCenter);
const text = computed(() => formatCoordinates(center.value.lat, center.value.lon));
</script>

<template>
  <div class="the-overlay-coordinates">
    <!-- Server-rendered so search engines and AIs find the creator on the hub, not only inside the index panel. -->
    <p class="the-overlay-coordinates__byline">
      {{ ui.madeBy }} <a :href="AUTHOR.url" target="_blank" rel="noopener" data-umami-event="author_click" data-umami-event-from="globe">{{ AUTHOR.name }}</a>
    </p>
    <!-- A live readout, not content: kept out of the accessibility tree so it never chatters. -->
    <p class="the-overlay-coordinates__value" aria-hidden="true" data-coordinates>{{ text }}</p>
  </div>
</template>
