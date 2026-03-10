<template>
<div class="field">
    <div class="input-wrapper" :class="{ error: hasError }">
        <component v-if="leftIcon" :is="leftIcon" class="icon" />

        <input
            class="input"
            :type="type"
            :placeholder="placeholder"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
        />


        <component
            v-if="rightIcon"
            :is="rightIcon"
            class="icon clickable"
            @click="$emit('right-click')"
        />
    </div>
</div>
</template>

<script setup>
defineProps({
modelValue: { type: String, default: "" },
    label: String,
    placeholder: String,
    type: { type: String, default: "text" },

    hasError: Boolean,
    leftIcon: [Object, Function],
    rightIcon: [Object, Function],
});

defineEmits(["update:modelValue", "right-click"]);
</script>


<style scoped>
.field{
    display:grid;
    gap:6px;
    width:100%;
}
.label{
    font-size:12px;
    color:#666;
}
.input-wrapper{
    width:100%;
    height:44px;
    background:#eee;
    border-radius:6px;
    display:flex;
    align-items:center;
    padding:0 10px;
    gap:8px;
}
.left-icon{
    width:22px;
    text-align:center;
}
.input{
    border:none;
    outline:none;
    background:transparent;
    flex:1;
    font-size:14px;

}
.right-icon{
    border:none;
    background:transparent;
    cursor:pointer;
    opacity:.7;
}

.input-wrapper{
    border: 1px solid #ddd;
    border-radius: 6px;
}

.input-wrapper.error{
    border-width: 1.5px;
    border-color: #e74c3c;
}

</style>
