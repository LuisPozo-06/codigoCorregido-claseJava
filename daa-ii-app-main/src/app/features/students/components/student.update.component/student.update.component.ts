import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { StudentInterface } from '../../interfaces/student.interface';

@Component({
  selector: 'app-student.update.component',
  imports: [ReactiveFormsModule],
  templateUrl: './student.update.component.html',
  styleUrls: ['./student.update.component.scss'] // Cambié styleUrl → styleUrls
})
export class StudentUpdateComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  student: StudentInterface | null = null;
  studentId: string;
  photoUrl: string | null = null; // Propiedad agregada para la vista previa

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {
    this.form = this.fb.group({
      documentNumber: ['', Validators.required],
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
    this.studentId = this.route.snapshot.paramMap.get('uid')!;
  }

  ngOnInit(): void {
    this.loadData(); // Ahora sí carga los datos del estudiante
  }

  loadData() {
    this.loading = true;
    this.studentService.getStudentById(this.studentId).subscribe({
      next: (data) => {
        this.student = data; // Guardar datos para el patch
        this.form.patchValue({
          documentNumber: this.student.documentNumber,
          name: this.student.name,
          lastName: this.student.lastName,
          phone: this.student.phone,
          email: this.student.email,
        });
      },
      error: (error) => {
        console.error('Error al cargar alumno:', error);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  save() {
    if (this.form.invalid) {
      this.toastr.error('Por favor completa todos los campos obligatorios.');
      return;
    }

    const updatedStudent: StudentInterface = {
      ...this.student,
      ...this.form.value,
      photoUrl: this.photoUrl // Si usas imagen en backend
    };

    this.studentService.updateStudent(this.studentId, updatedStudent).subscribe({
      next: () => {
        this.toastr.success('Alumno actualizado correctamente.');
        this.router.navigate(['student/list']);
      },
      error: (error) => {
        console.error('Error al actualizar alumno:', error);
        this.toastr.error('Error al actualizar el alumno.');
      }
    });
  }

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.photoUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  cancel() {
    this.router.navigate(['student/list']);
  }
}
