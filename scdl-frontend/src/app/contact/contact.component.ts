// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { Contact } from '../contact';
// import { ContactService } from '../contact-us.service';

// @Component({
//   selector: 'app-contact',
//   templateUrl: './contact.component.html',
//   styleUrls: ['./contact.component.css']
// })
// export class ContactComponent implements OnInit {

//   contactMessage: Contact = new Contact();
//   contact: any;
//   contactService: any;
//   //contactService: any;
//   constructor(private contactServices: ContactService,
//     private router: Router) { }

//   ngOnInit(): void {
//   }

//   saveMessage(){
//     this.contactService.createMessage(this.contactMessage).subscribe( (data: any) =>{
//       console.log(data);
//     this.router.navigate(['/home']);
//     },
//       (    error: any) => console.log(error));
//   }

//   goToContactList(){
//     this.router.navigate(['/home']);
//   }
  
//   onSubmit(){
//     console.log(this.contact);
//     this.saveMessage();
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Contact } from '../contact';
import { ContactService } from '../contact-us.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  contact: Contact = new Contact();  // Use consistent naming

  constructor(
    private contactService: ContactService,
    private router: Router
  ) { }

  ngOnInit(): void { }

  saveMessage(): void {
    this.contactService.createMessage(this.contact).subscribe(
      data => {
        console.log('Message saved:', data);
        this.goToHome();
      },
      error => {
        console.error('Error saving message:', error);
      }
    );
  }

  goToHome(): void {
    this.router.navigate(['/home']);
  }

  onSubmit(): void {
    console.log('Form submitted:', this.contact);
    this.saveMessage();
  }
}
