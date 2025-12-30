import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { ServiceService } from '../shared/service.service';
import { DialogRef } from '@angular/cdk/dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-edit-comp',
  templateUrl: './add-edit-comp.component.html',
  styleUrls: ['./add-edit-comp.component.scss']
})
export class AddEditCompComponent implements OnInit {

  empForm: FormGroup;
  education: string[] = ['Matric', 'Diploma', 'InterMediate', 'Graduate', 'Post-Graduate']

  constructor(private fb: FormBuilder, private service: ServiceService,
    private dialogref: MatDialogRef<AddEditCompComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) {


    this.empForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      education: ['', Validators.required],
      company: ['', Validators.required],
      exp: ['', Validators.required],
      package: ['', Validators.required],
    })
  }

  ngOnInit(): void {
    this.empForm.patchValue(this.data)
  }

  onFormSubmit() {
    // debugger;
    if (this.empForm.valid) {
      if (this.data) {

        this.service.updateEmployee(this.data.id, this.empForm.value).subscribe({
          next: (value: any) => {
            alert("Employee Details Updated Successfully " + value.id)
            this.dialogref.close(true)
          },
          error: (err: any) => {
            alert(err);

          }
        })

      } else {

        this.service.addEmployee(this.empForm.value).subscribe({
          next: (value: any) => {
            alert("Employee Added Successful " + value.id)
            this.dialogref.close(true)
          },
          error: (err: any) => {
            alert(err);

          }
        });
      }

    }
  }
}
