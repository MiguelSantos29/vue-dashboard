<template>
  <div class="dashboard-layout">
    <SideBar />
    <div class="dashboard-content">
      <div class="topo">
        <HeaderOver />
      </div>
      <div class="view-wrap">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup>
import SideBar from "./SideBar.vue";
import { RouterView } from "vue-router";
import HeaderOver from "./HeaderOver.vue";
</script>

<style scoped>
.dashboard-layout{
    display:flex;
    min-height: 100vh;
    background-color: #F4F7FE;
}

.dashboard-content{
    flex:1;
    display:flex;
    flex-direction:column;
    min-width:0;
    min-height:0;
}

.topo{
    height:10vh;
    max-height:10vh;
    flex:0 0 10vh;
    overflow:hidden;
}

.view-wrap{
    flex:1;
    min-height:0;
    overflow:auto;
}

@media (max-width: 1200px), (max-height: 700px) {
    .topo{
        display:none;
    }
}
</style>
