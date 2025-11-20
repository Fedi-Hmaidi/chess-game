import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoggerPanelComponent } from './logger-panel.component';

describe('LoggerPanelComponent', () => {
  let component: LoggerPanelComponent;
  let fixture: ComponentFixture<LoggerPanelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoggerPanelComponent]
    });
    fixture = TestBed.createComponent(LoggerPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
