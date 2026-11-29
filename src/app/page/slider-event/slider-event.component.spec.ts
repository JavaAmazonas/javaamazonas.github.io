import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SliderEventComponent } from './slider-event.component';

describe('SliderEventComponent', () => {
  let component: SliderEventComponent;
  let fixture: ComponentFixture<SliderEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SliderEventComponent],
      providers: [provideRouter([])],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SliderEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list the Java Day first, linking to its page', () => {
    expect(component.events[0].route).toBe('/javaday');
  });
});
