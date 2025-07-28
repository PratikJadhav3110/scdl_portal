// // import { HttpClient } from '@angular/common/http';
// // import { Injectable } from '@angular/core';
// // import { Observable } from 'rxjs';
// // import { Contact } from './contact';

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class ContactService {
// //   private baseURL = "http://localhost:8080/api/contact";

// //   constructor(private httpClient: HttpClient) { }
  
// //   getContactList(): Observable<Contact[]>{
// //     return this.httpClient.get<Contact[]>(`${this.baseURL}`);
// //   }

// //   createMessage(contact: Contact): Observable<Object>{
// //     return this.httpClient.post(`${this.baseURL}`, contact);
// //   }

// //   getContactById(id: number): Observable<Contact>{
// //     return this.httpClient.get<Contact>(`${this.baseURL}/${id}`);
// //   }

// //   updateContact(id: number, employee: Contact): Observable<Object>{
// //     return this.httpClient.put(`${this.baseURL}/${id}`, employee);
// //   }

// //   deleteContact(id: number): Observable<Object>{
// //     return this.httpClient.delete(`${this.baseURL}/${id}`);
// //   }
// // }
// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { Contact } from '../contact';
// import { ContactService } from '../../contact-us.service';


// @Component({
//   selector: 'app-contact',
//   templateUrl: './contact.component.html',
//   styleUrls: ['./contact.component.css']
// })
// export class ContactComponent implements OnInit {

//   contactMessage: Contact = new Contact();

//   constructor(private contactService: ContactService, private router: Router) { }

//   ngOnInit(): void {}

//   saveMessage() {
//     this.contactService.createEmployee(this.contactMessage).subscribe(
//       (      data: any) => {
//         console.log(data);
//         this.router.navigate(['/home']);
//       },
//       (      error: any) => console.log(error)
//     );
//   }

//   onSubmit() {
//     console.log(this.contactMessage);
//     this.saveMessage();
//   }
// }
// export {
//   // @Injectable({
//   //   providedIn: 'root'
//   // })
//   // export class ContactService {
//   //   private baseURL = "http://localhost:8080/api/contact";
//   //   constructor(private httpClient: HttpClient) { }
//   //   getContactList(): Observable<Contact[]>{
//   //     return this.httpClient.get<Contact[]>(`${this.baseURL}`);
//   //   }
//   //   createMessage(contact: Contact): Observable<Object>{
//   //     return this.httpClient.post(`${this.baseURL}`, contact);
//   //   }
//   //   getContactById(id: number): Observable<Contact>{
//   //     return this.httpClient.get<Contact>(`${this.baseURL}/${id}`);
//   //   }
//   //   updateContact(id: number, employee: Contact): Observable<Object>{
//   //     return this.httpClient.put(`${this.baseURL}/${id}`, employee);
//   //   }
//   //   deleteContact(id: number): Observable<Object>{
//   //     return this.httpClient.delete(`${this.baseURL}/${id}`);
//   //   }
//   // }
//   ContactService
// };

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact } from './contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private baseURL = "http://localhost:8080/api/contact";

  constructor(private httpClient: HttpClient) { }

  createMessage(contact: Contact): Observable<Object> {
    return this.httpClient.post(this.baseURL, contact);
  }
}
