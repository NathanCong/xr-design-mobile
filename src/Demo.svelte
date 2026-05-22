<script lang="ts">
  import { Button } from '@/main'
  let count = 0
  function inc() { count += 1 }
</script>

<main style="font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; padding:24px;">
  <h2>Button 组件示例</h2>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin:12px 0;">
    <Button variant="primary" onClick={inc}>Primary</Button>
    <Button variant="secondary" onClick={inc}>Secondary</Button>
    <Button variant="ghost" onClick={inc}>Ghost</Button>
    <Button variant="primary" size="lg" onClick={inc}>Large</Button>
    <Button variant="primary" size="sm" disabled>Disabled</Button>
  </div>

  <p>点击次数：{count}</p>
</main>

<style>
  h2 { margin: 0 0 8px 0 }
</style>
