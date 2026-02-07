import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LavAireComponent } from './lav-aire.component';

describe('LavAireComponent', () => {
  let component: LavAireComponent;
  let fixture: ComponentFixture<LavAireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LavAireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LavAireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
