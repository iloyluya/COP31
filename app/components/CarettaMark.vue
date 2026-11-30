<template>
  <svg viewBox="0 0 200 160" aria-hidden="true" focusable="false" class="turtle">
    <ellipse class="flip" cx="52" cy="48" rx="34" ry="13" transform="rotate(-32 52 48)" />
    <ellipse class="flip" cx="52" cy="112" rx="34" ry="13" transform="rotate(32 52 112)" />
    <ellipse class="flip" cx="138" cy="44" rx="18" ry="8" transform="rotate(30 138 44)" />
    <ellipse class="flip" cx="138" cy="116" rx="18" ry="8" transform="rotate(-30 138 116)" />
    <ellipse class="head" cx="166" cy="80" rx="20" ry="16" />
    <circle class="eye" cx="174" cy="74" r="3" />
    <ellipse class="shell" cx="96" cy="80" rx="58" ry="44" />
    <path class="scute" d="M96 44 118 62v36L96 116 74 98V62zM74 62 50 70v20l24 8M118 62l24 8v20l-24 8" />
  </svg>
</template>

<style scoped>
.turtle { display: block; }
.shell { fill: #2f8f6f; }
.scute { fill: none; stroke: #bce8d3; stroke-width: 3; stroke-linejoin: round; }
.flip, .head { fill: #e0a24b; }
.eye { fill: #06303f; }
</style>
