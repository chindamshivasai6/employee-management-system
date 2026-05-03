<template>
  <div class="container mt-5">
    <div class="card p-4 shadow">
      <h2 class="text-center mb-4">Employee Management System</h2>

      <EmployeeForm 
        :selectedEmployee="selectedEmployee"
        @save="saveEmployee"
      />

      <hr />

      <input 
        v-model="search"
        class="form-control mb-3"
        placeholder="Search employee..."
      />

      <EmployeeList 
        :employees="filteredEmployees"
        @delete="deleteEmployee"
        @edit="editEmployee"
      />
    </div>
  </div>
</template>

<script>
import api from "./services/api";
import EmployeeForm from "./components/EmployeeForm.vue";
import EmployeeList from "./components/EmployeeList.vue";

export default {
  components: { EmployeeForm, EmployeeList },

  data() {
    return {
      employees: [],
      selectedEmployee: null,
      search: ""
    };
  },

  computed: {
    filteredEmployees() {
      return this.employees.filter(emp =>
        emp.name.toLowerCase().includes(this.search.toLowerCase())
      );
    }
  },

  methods: {
    fetchEmployees() {
      api.getEmployees().then(res => {
        this.employees = res.data;
      });
    },

    saveEmployee(emp) {
      if (emp.id) {
        api.updateEmployee(emp.id, emp).then(() => {
          alert("Employee Updated!");
          this.fetchEmployees();
        });
      } else {
        api.addEmployee(emp).then(() => {
          alert("Employee Added!");
          this.fetchEmployees();
        });
      }
      this.selectedEmployee = null;
    },

    deleteEmployee(id) {
      if (confirm("Are you sure?")) {
        api.deleteEmployee(id).then(() => {
          alert("Employee Deleted!");
          this.fetchEmployees();
        });
      }
    },

    editEmployee(emp) {
      this.selectedEmployee = { ...emp };
    }
  },

  mounted() {
    this.fetchEmployees();
  }
};
</script>