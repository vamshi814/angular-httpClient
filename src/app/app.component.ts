import { Component } from '@angular/core';
import { DataService } from './Services/data.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-httpClient';

  data: any;

  constructor(private dataService: DataService) { }
  getDataClicked() {
    this.dataService.getData().subscribe(
      (response) => {
      console.log('Button clicked!');
      this.data = response;
      console.log(this.data);
    });
    
  }
}
