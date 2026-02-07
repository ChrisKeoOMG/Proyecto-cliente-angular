import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinisplitComponent } from './minisplit.component';

describe('MinisplitComponent', () => {
  let component: MinisplitComponent;
  let fixture: ComponentFixture<MinisplitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinisplitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinisplitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
