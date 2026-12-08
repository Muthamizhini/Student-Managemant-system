
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  studentId: string;
  name: string;
  email: string;
  age: number | null;
  department: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  studentId = '';
  studentName = '';
  studentEmail = '';
  studentAge: number | null = null;
  studentDepartment = '';

  students: Student[] = [];
  searchText = '';
  editingStudentId: number | null = null;

  private storageKey = 'studentManagementData';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    const savedData = localStorage.getItem(this.storageKey);

    if (savedData) {
      try {
        this.students = JSON.parse(savedData);
      } catch {
        this.students = [];
      }
    }
  }

  saveToStorage(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.students)
    );
  }

  addStudent(): void {

    if (
      !this.studentId.trim() ||
      !this.studentName.trim() ||
      !this.studentEmail.trim() ||
      this.studentAge === null ||
      !this.studentDepartment.trim()
    ) {
      alert('Please fill all student details.');
      return;
    }

    if (this.editingStudentId !== null) {

      const index = this.students.findIndex(
        student => student.id === this.editingStudentId
      );

      if (index !== -1) {
        this.students[index] = {
          id: this.editingStudentId,
          studentId: this.studentId,
          name: this.studentName,
          email: this.studentEmail,
          age: this.studentAge,
          department: this.studentDepartment
        };
      }

      alert('Student updated successfully!');

    } else {

      const newStudent: Student = {
        id: Date.now(),
        studentId: this.studentId,
        name: this.studentName,
        email: this.studentEmail,
        age: this.studentAge,
        department: this.studentDepartment
      };

      this.students.push(newStudent);

      alert('Student added successfully!');
    }

    this.saveToStorage();
    this.clearForm();
  }

  editStudent(student: Student): void {
    this.editingStudentId = student.id;

    this.studentId = student.studentId;
    this.studentName = student.name;
    this.studentEmail = student.email;
    this.studentAge = student.age;
    this.studentDepartment = student.department;
  }

  deleteStudent(id: number): void {

    if (confirm('Are you sure you want to delete this student?')) {

      this.students = this.students.filter(
        student => student.id !== id
      );

      this.saveToStorage();

      alert('Student deleted successfully!');

      if (this.editingStudentId === id) {
        this.clearForm();
      }
    }
  }

  get filteredStudents(): Student[] {

    const search = this.searchText.toLowerCase().trim();

    return this.students.filter(student =>
      student.studentId.toLowerCase().includes(search) ||
      student.name.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.department.toLowerCase().includes(search)
    );
  }

  get departmentCount(): number {
    const departments = this.students
      .map(student => student.department.trim().toLowerCase())
      .filter(department => department !== '');

    return new Set(departments).size;
  }

  clearForm(): void {
    this.studentId = '';
    this.studentName = '';
    this.studentEmail = '';
    this.studentAge = null;
    this.studentDepartment = '';
    this.editingStudentId = null;
  }
}
