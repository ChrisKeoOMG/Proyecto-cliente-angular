import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CamRefriComponent } from './cam-refri.component';

describe('CamRefriComponent', () => {
  let component: CamRefriComponent;
  let fixture: ComponentFixture<CamRefriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CamRefriComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CamRefriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
