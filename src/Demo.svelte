<script lang="ts">
  import { Button } from '@/main'
  let count = 0
  function inc() { count += 1 }
</script>

<div class="demo">
  <section>
    <Button variant="primary" onClick={inc}>Primary</Button>
    <Button variant="secondary" onClick={inc}>Secondary</Button>
    <Button variant="ghost" onClick={inc}>Ghost</Button>
    <Button variant="primary" size="lg" onClick={inc}>Large</Button>
    <Button variant="primary" size="sm" disabled>Disabled</Button>

    <p>点击次数：{count}</p>
  </section>
</div>

<style lang="less" scoped>
.demo {}
</style>
