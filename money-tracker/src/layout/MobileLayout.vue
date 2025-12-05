<template>
  <div class="flex flex-col h-screen">
    <!-- 顶部标题栏 -->
    <div class="h-12 bg-white border-b flex items-center justify-center font-bold">
      MyMoney Mobile
    </div>

    <!-- 中间内容区 (复用路由) -->
    <div class="flex-1 overflow-auto bg-gray-50 p-4">
      <router-view />
    </div>

    <!-- 底部 TabBar -->
    <div class="h-14 bg-white border-t flex justify-around items-center">
      <!-- 这里放图标：首页、流水、我的 -->
      <div>首页</div>
      <div>流水</div>
      <div>我的</div>
    </div>
  </div>
</template>