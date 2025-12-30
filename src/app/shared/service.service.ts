import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
// import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {


    constructor(private http:HttpClient){}
   
      // create data
   addEmployee(data: any): Observable<any>{
    
    return this.http.post("http://localhost:3000/employees", data);
   }

   // Update Data 
   updateEmployee(id:number, data:any) : Observable<any>{
    return this.http.put(`http://localhost:3000/employees/${id}`, data);
   }

   //  fetch/get data

   getAllEmployee():Observable<any>{
    return this.http.get("http://localhost:3000/employees");

   }

   
   // Delete Data 
   deleteEmployee(id:any) : Observable<any>{
    return this.http.delete(`http://localhost:3000/employees/${id}`);
   }

   
}
