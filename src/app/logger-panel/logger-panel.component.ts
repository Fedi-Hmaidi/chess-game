import { Component, OnInit } from '@angular/core';
import { LoggerService } from '../logger.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logger-panel',
  templateUrl: './logger-panel.component.html',
  styleUrls: ['./logger-panel.component.css'],
    standalone: true,
      imports: [CommonModule]

})
export class LoggerPanelComponent implements OnInit {

  logs: string[] = [];

ngOnInit(): void {
  setInterval(() => {
    this.logs = LoggerService.instance.getLogs();
  }, 200); 

console.log(this.logs);
}

}
