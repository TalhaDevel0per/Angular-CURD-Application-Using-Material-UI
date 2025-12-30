import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddEditCompComponent } from './add-edit-comp/add-edit-comp.component';
import { ServiceService } from './shared/service.service';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {


  title = 'Angular-CURD-Application-Using-Material-UI';



  displayedColumns: string[] = [
    'id', 
    'firstname', 
    'lastname', 
    'email',
    'dob',
    'gender',
    'education',
    'company',
    'exp',
    'package',
    'action'
  
  ];
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor (private dialog : MatDialog, private service:ServiceService){ }
    openAddEditEmpForm(){
      // this.getEmployeeList()
      const dialogRef = this.dialog.open(AddEditCompComponent)
      dialogRef.afterClosed().subscribe({
        next: (val)=>{
          if(val){
            this.getEmployeeList()
          }
        }
      })

    }

    editEmpForm(data:any){
      this.dialog.open(AddEditCompComponent, {
        data,
      })

    }

    ngOnInit(): void {
            this.getEmployeeList()

    }

    getEmployeeList(){
      this.service.getAllEmployee().subscribe({
        next: (res)=>{
          this.dataSource = new MatTableDataSource(res)
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator
          // console.log(res);

        },
        error:(err:any)=>{
          alert(err);
        }
      })
    }

    applyFilter(event: Event){
      const filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter =filterValue.trim().toLowerCase();

      if(this.dataSource.paginator){
        this.dataSource.paginator.firstPage();
      }
    }
 

    deleteEmp(id:number){
      this.service.deleteEmployee(id).subscribe({
        next:(res)=>{
          alert("Employee Deleted !0")
          this.getEmployeeList();  // for auto refresh data

        },
        error:console.log
      })
    }
}