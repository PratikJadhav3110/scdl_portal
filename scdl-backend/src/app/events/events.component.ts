import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {
  events = [
    {
      title: 'Symbiosis Skills and Professional University Initiative for Women Empowerment',
      date: new Date('2022-March-8'),
      description: 'A small step towards women’s empowerment but a giant step towards human development! .',
      image: 'assets/events/event1.jpg'
    },
    {
      title: 'Symbiosis FICCI HE Excellence Award 2020',
      date: new Date('2021-February-25'),
      description: 'Federation of Indian Chamber of Commerce & Industry (FICCI) is conferring the ‘Lifetime Achievement Award’, to our Founder & President Dr. S B Mujumdar Sir.',
      image: 'assets/events/events2.jpg'
    },
    {
      title: 'Asian Association of Open Universities AAOU 2022',
      date: new Date('2022-April-21'),
      description: 'SCDL is an active member of Asian Association....',
      image: 'assets/events/event3.jpg'
    },
    {
      title: 'Symbiosis Skills and Professional University at Vice Chancellors Conclave',
      date: new Date('2020-08-25'),
      description: '',
      image: 'assets/events/event4.jpg'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }
}