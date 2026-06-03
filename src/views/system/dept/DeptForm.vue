<template>
  <el-dialog :title="isEdit ? '编辑机构' : '新增机构'"
             v-model="visible"
             width="500px">
    <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">

      <el-form-item label="上级机构" prop="parentId">
        <el-tree-select
          v-model="form.parentId"
          :data="deptTree"
          check-strictly
          placeholder="请选择上级机构"
          :props="{ label: 'name', children: 'children', value: 'id' }"
        />
      </el-form-item>

      <el-form-item label="机构名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>

      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="form.sort" :min="0" />
      </el-form-item>

      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :value="1">正常</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>

    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="submitForm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { addDept, updateDept ,getDeptTree} from "@/api/system/dept";
import type { Dept } from "@/api/system/dept";
import { ElTreeSelect } from 'element-plus';

// 添加这一行来声明自定义事件
const emit = defineEmits(['success']); // 👈 添加这行

const visible = ref(false);
const isEdit = ref(false);
const deptTree = ref([]);

const formRef = ref();

const form = reactive<Dept>({
  id: undefined,
  parentId: 0,
  name: "",
  sort: 0,
  status: 1
});

const rules = {
  name: [{ required: true, message: "请输入名称", trigger: "blur" }],
  parentId: [{ required: true, message: "请选择上级机构", trigger: "change" }]
};

async function open(row: Dept | null) {
  visible.value = true;
  // deptTree.value = tree;
  const treeData =  await getDeptTree();
  deptTree.value = [{ id: 0, name: "顶级机构", children: treeData }];
  if (row) {
    isEdit.value = true;
    Object.assign(form, row);
  } else {
    isEdit.value = false;
    Object.assign(form, {
      id: undefined,
      parentId: 0,
      name: "",
      sort: 0,
      status: 1
    });
  }
}

async function submitForm() {
  await formRef.value.validate();
  if (isEdit.value) {
    await updateDept(form);
  } else {
    await addDept(form);
  }
  visible.value = false;
  emit("success");
}

defineExpose({ open });
</script>
