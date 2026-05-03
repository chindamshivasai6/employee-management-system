<template>
  <form @submit.prevent="handleSubmit" class="mb-4">
    <div class="row g-2">
      <div class="col-md-3">
        <input v-model="employee.name" class="form-control" placeholder="Name" required />
      </div>
      <div class="col-md-3">
        <input v-model="employee.designation" class="form-control" placeholder="Designation" required />
      </div>
      <div class="col-md-3">
        <input v-model="employee.department" class="form-control" placeholder="Department" required />
      </div>
      <div class="col-md-2">
        <input v-model="employee.salary" type="number" class="form-control" placeholder="Salary" required />
      </div>
      <div class="col-md-1">
        <button class="btn btn-primary w-100">
          {{ employee.id ? 'Update' : 'Add' }}
        </button>
      </div>
    </div>
  </form>
</template>

<script>
export default {
  props: ["selectedEmployee"],

  data() {
    return {
      employee: {
        name: "",
        designation: "",
        department: "",
        salary: ""
      }
    };
  },

  watch: {
    selectedEmployee: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.employee = { ...newVal };
        }
      }
    }
  },

  methods: {
    handleSubmit() {
      this.$emit("save", this.employee);

      this.employee = {
        name: "",
        designation: "",
        department: "",
        salary: ""
      };
    }
  }
};
</script>