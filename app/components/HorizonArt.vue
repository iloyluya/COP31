<template>
  <div class="horizon" aria-hidden="true">
    <svg class="sea s1" viewBox="0 0 2880 120" preserveAspectRatio="none" focusable="false"><path d="M0 62Q360 18 720 62T1440 62T2160 62T2880 62V120H0Z" /></svg>
    <svg class="sea s2" viewBox="0 0 2880 120" preserveAspectRatio="none" focusable="false"><path d="M0 84Q360 50 720 84T1440 84T2160 84T2880 84V120H0Z" /></svg>
    <svg class="sea s3" viewBox="0 0 2880 120" preserveAspectRatio="none" focusable="false"><path d="M0 102Q360 84 720 102T1440 102T2160 102T2880 102V120H0Z" /></svg>
  </div>
</template>

<style scoped>
.horizon { position: absolute; inset: auto 0 -1px; overflow: hidden; pointer-events: none; direction: ltr; }
.sea { position: absolute; left: 0; bottom: 0; width: 200%; height: 100%; display: block; animation: drift 22s linear infinite; }
.s1 path { fill: #118ab2; }
.s2 { animation-duration: 15s; animation-direction: reverse; }
.s2 path { fill: #17a589; }
.s3 { animation-duration: 30s; }
.s3 path { fill: var(--bg); }
@keyframes drift { to { transform: translateX(-50%); } }
</style>
