import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivesYoutubeComponent } from './lives-youtube.component';

describe('LivesYoutubeComponent', () => {
  let component: LivesYoutubeComponent;
  let fixture: ComponentFixture<LivesYoutubeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivesYoutubeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LivesYoutubeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should feature the first live of the channel with its own screenshot', () => {
    expect(component.first.id).toBe('gDnvbuLYyGM');
    expect(component.first.speaker).toBe('Prof. Isidro');
    expect(component.firstImage.src).toBe('assets/live-ia-na-vida-do-dev.jpeg');
  });

  it('should list up to four recent lives, newest first, without the featured one', () => {
    expect(component.recent.length).toBe(4);
    expect(component.recent.some((l) => l.id === component.first.id)).toBeFalse();
    expect(component.recent[0].id).toBe('0uJCruw-4pY');
  });
});
